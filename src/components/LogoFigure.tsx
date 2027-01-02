"use client";

// 메인 대문 오른쪽의 원형 로고 — FDM 3D 프린터가 로고를 한 층씩 출력하는 장면
//  1) 노즐이 베드(바닥판)로 내려옴
//  2) 6초 동안 아래 원호 → 가운데 글자 → 위 원호 순서로 한 층씩 출력
//     (홀수 층은 왼쪽→오른쪽, 짝수 층은 오른쪽→왼쪽, 빈 곳은 빠르게 건너감)
//  3) 노즐이 위로 빠지고, 완성된 로고가 그대로 남음
// 한 번만 재생돼요. 로고를 누르면 다시 출력해요.
// "움직임 줄이기"를 켠 사람에게는 완성된 로고만 바로 보여요.
import { useEffect, useId, useRef } from "react";

/* ───────── 여기 숫자와 색만 바꾸면 돼요 ───────── */
const LAYERS = 40; // 층 수
const APPROACH_SECONDS = 0.9; // 노즐이 베드로 내려오는 시간
const PRINT_SECONDS = 6; // 출력 시간
const RETRACT_SECONDS = 0.8; // 노즐이 위로 빠지는 시간
const COOL_SECONDS = 0.4; // 방금 나온 재료가 원래 색으로 식는 시간
const HOT_COLOR = "#ff7a1a"; // 방금 나온 재료 색 (밝은 주황)
const LINE_COLOR = "#0a2440"; // 가로 적층선 색
const LINE_OPACITY = 0.2; // 가로 적층선 진하기 (0 = 안 보임, 1 = 진함)
const PRINTER_OPACITY = 0.5; // 프린터(베드·갠트리·노즐) 진하기
const TRAVEL_SPEED_RATIO = 6; // 빈 곳을 건너갈 때 출력 속도의 몇 배로 움직일지
const TURN_SLOW_DISTANCE = 60; // 방향을 바꾸기 전후로 감속하는 거리 (로고 좌표 단위)
const TURN_MIN_SPEED = 0.3; // 방향을 바꾸는 순간의 속도 (출력 속도 대비)
/* ─────────────────────────────────────────────── */

// 로고 원본(public/images/logo2.svg)의 도형 좌표를 그대로 옮긴 것 — 모양을 바꾸지 마세요
type Shape = { d: string } | { cx: number; cy: number; r: number };
const SHAPES: Shape[] = [
  { d: "M219.1 874.2A791 791 0 0 1 1780.9 874.2H1729.2A740 740 0 0 0 270.8 874.2Z" }, // 위쪽 원호
  { d: "M220.8 1136.2A791 791 0 0 0 1779.2 1136.2H1727.4A740 740 0 0 1 272.6 1136.2Z" }, // 아래쪽 원호
  { d: "M272.4 874.2H372.1V981.2H272.4ZM272.4 1027.8H372.1V1136.8H272.4Z" }, // H
  { d: "M432 874.2H490.4L576.3 1046.8V1136.8H432Z" }, // Y
  { d: "M721.4 874.2H777.6V1136.8H635.4V1046.8Z" },
  { cx: 605.7, cy: 946, r: 71.9 },
  { d: "M835.9 874.9L961.5 965.3L835.9 1055.3Z" }, // P
  { d: "M963.6 874.2H1029.3V1136.8H835.9V1055.6H963.6Z" },
  { cx: 1140, cy: 930.9, r: 56.9 }, // H
  { cx: 1140, cy: 1079.9, r: 56.9 },
  { d: "M1248.6 874.2H1317V1136.8H1248.6Z" },
  { d: "M1496.8 874.2H1561.3V1003.2L1376.7 964V923.4H1496.8Z" }, // E
  { d: "M1561.3 1003.6V1136.8H1496.8V1086.2H1376.7V1043.1Z" },
  { d: "M1631.8 874.2H1727.2V1046.6Z" }, // N
  { d: "M1620 969.2L1716.6 1136.8H1620Z" },
];

// 로고가 차지하는 높이 (원 바깥 지름 = 1000 ± 791)
const LOGO_TOP = 209;
const LOGO_BOTTOM = 1791;
const LAYER_H = (LOGO_BOTTOM - LOGO_TOP) / LAYERS;
const layerTop = (i: number) => LOGO_BOTTOM - (i + 1) * LAYER_H; // i = 0 이 맨 아래 층

// 프린터 위치 (로고 좌표 단위)
const PARK_X = 1000; // 쉬는 자리 (가운데 위)
const PARK_Y = 150; // 쉬는 자리의 노즐 끝 높이
const FULL = { x0: 0, x1: 2000 };
const NONE = { x0: 0, x1: 0 };

type Plan = {
  t: Float64Array; // 각 지점에 도착하는 시각 (출력 시작부터, 초)
  x: Float64Array;
  y: Float64Array;
  layer: Int16Array; // 지금 작업 중인 층
  inLayer: Uint8Array; // 1 = 층 안에서 움직이는 중, 0 = 층 바꾸러 이동 중
  extruding: Uint8Array; // 1 = 이 지점까지 재료를 짜내며 왔음
  chunks: { layer: number; x0: number; x1: number; t: number }[]; // 식는 색을 칠할 작은 조각
};

// 로고를 보이지 않는 캔버스에 그려서, 층마다 재료가 있는 구간을 찾고 노즐 경로를 만들어요
function buildPlan(): Plan | null {
  const S = 0.5; // 캔버스 1칸 = 로고 2단위
  const W = 1000;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = W;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.scale(S, S);
  for (const s of SHAPES) {
    if ("d" in s) ctx.fill(new Path2D(s.d));
    else {
      ctx.beginPath();
      ctx.arc(s.cx, s.cy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const px = ctx.getImageData(0, 0, W, W).data;

  // 층마다 재료가 있는 가로 구간들
  const MIN_GAP = 8;
  const intervals: [number, number][][] = [];
  for (let i = 0; i < LAYERS; i++) {
    const r0 = Math.floor(layerTop(i) * S);
    const r1 = Math.min(W - 1, Math.ceil((layerTop(i) + LAYER_H) * S) - 1);
    const filled = new Uint8Array(W);
    for (let r = r0; r <= r1; r++)
      for (let c = 0; c < W; c++) if (px[(r * W + c) * 4 + 3] > 64) filled[c] = 1;
    const list: [number, number][] = [];
    for (let c = 0; c < W; c++) {
      if (!filled[c]) continue;
      let e = c;
      while (e + 1 < W && filled[e + 1]) e++;
      const a = c / S;
      const b = (e + 1) / S;
      const last = list[list.length - 1];
      if (last && a - last[1] < MIN_GAP) last[1] = b;
      else list.push([a, b]);
      c = e;
    }
    intervals.push(list);
  }

  // 노즐 경로: 2단위마다 한 점씩, 도착 시각을 계산
  const T: number[] = [], X: number[] = [], Y: number[] = [], L: number[] = [], IN: number[] = [], EX: number[] = [];
  const push = (t: number, x: number, y: number, l: number, inL: number, ex: number) => {
    T.push(t); X.push(x); Y.push(y); L.push(l); IN.push(inL); EX.push(ex);
  };
  const layerInfo: { startIdx: number; start: number; dir: number }[] = [];
  const DX = 2;
  let t = 0;
  let cx = 0;
  let started = false;
  for (let i = 0; i < LAYERS; i++) {
    const list = intervals[i];
    const top = layerTop(i);
    const dir = i % 2 === 0 ? 1 : -1; // 1층(홀수) = 왼쪽→오른쪽
    if (!list.length) {
      layerInfo.push({ startIdx: -1, start: 0, dir });
      continue;
    }
    const a = list[0][0];
    const b = list[list.length - 1][1];
    const start = dir > 0 ? a : b;
    const end = dir > 0 ? b : a;
    if (!started) {
      cx = start;
      started = true;
    } else {
      // 갠트리가 한 층 높이만큼 올라감 → 새 층의 시작점으로 이동
      t += LAYER_H / TRAVEL_SPEED_RATIO;
      push(t, cx, top, i, 0, 0);
      t += Math.abs(start - cx) / TRAVEL_SPEED_RATIO;
      cx = start;
    }
    push(t, cx, top, i, 1, 0);
    layerInfo.push({ startIdx: T.length - 1, start, dir });

    const len = Math.abs(end - start);
    const n = Math.ceil(len / DX);
    for (let k = 1; k <= n; k++) {
      const d = Math.min(k * DX, len);
      const mid = start + dir * (d - DX / 2);
      const inside = list.some(([p, q]) => mid >= p && mid <= q);
      let speed = inside ? 1 : TRAVEL_SPEED_RATIO;
      const fromTurn = Math.min(d - DX / 2, len - (d - DX / 2));
      if (fromTurn < TURN_SLOW_DISTANCE)
        speed *= TURN_MIN_SPEED + (1 - TURN_MIN_SPEED) * Math.max(0, fromTurn / TURN_SLOW_DISTANCE);
      const x = start + dir * d;
      t += Math.abs(x - cx) / speed;
      cx = x;
      push(t, x, top, i, 1, inside ? 1 : 0);
    }
  }
  if (!T.length) return null;

  // 전체가 정확히 PRINT_SECONDS 가 되도록 맞춤 (그래서 출력 속도가 일정해요)
  const scale = PRINT_SECONDS / t;
  const tArr = Float64Array.from(T, (v) => v * scale);

  // 식는 색을 칠할 조각 (약 20단위씩)
  const CHUNK = 20;
  const chunks: Plan["chunks"] = [];
  intervals.forEach((list, i) => {
    const info = layerInfo[i];
    if (info.startIdx < 0) return;
    for (const [p, q] of list) {
      const count = Math.max(1, Math.round((q - p) / CHUNK));
      for (let k = 0; k < count; k++) {
        const x0 = p + ((q - p) * k) / count;
        const x1 = p + ((q - p) * (k + 1)) / count;
        const steps = Math.abs((x0 + x1) / 2 - info.start) / DX;
        const idx = Math.min(tArr.length - 1, info.startIdx + Math.floor(steps));
        const next = Math.min(tArr.length - 1, idx + 1);
        const f = steps - Math.floor(steps);
        chunks.push({ layer: i, x0, x1, t: tArr[idx] + (tArr[next] - tArr[idx]) * f });
      }
    }
  });

  return {
    t: tArr,
    x: Float64Array.from(X),
    y: Float64Array.from(Y),
    layer: Int16Array.from(L),
    inLayer: Uint8Array.from(IN),
    extruding: Uint8Array.from(EX),
    chunks,
  };
}

const ease = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

export default function LogoFigure() {
  const clipId = `logo-shape-${useId().replace(/:/g, "")}`;
  const rootRef = useRef<HTMLElement>(null);
  const replayRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const showDone = () => root.setAttribute("data-ready", "");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showDone();
      return;
    }
    const plan = buildPlan();
    if (!plan) {
      showDone();
      return;
    }

    const q = <T extends Element>(sel: string) => Array.from(root.querySelectorAll<T>(sel));
    const layerRects = q<SVGRectElement>("[data-layer]");
    const lineRects = q<SVGRectElement>("[data-line]");
    const hotGroup = root.querySelector("[data-hot]")!;
    const gantry = root.querySelector("[data-gantry]")!;
    const head = root.querySelector("[data-head]")!;
    const bead = root.querySelector<SVGElement>("[data-bead]")!;

    // 식는 색 조각을 SVG에 만들어 넣음
    const NS = "http://www.w3.org/2000/svg";
    const hot = plan.chunks.map((c) => {
      const el = document.createElementNS(NS, "rect");
      el.setAttribute("y", String(layerTop(c.layer) - 0.4));
      el.setAttribute("height", String(LAYER_H + 0.8));
      el.setAttribute("fill", HOT_COLOR);
      el.setAttribute("visibility", "hidden");
      hotGroup.appendChild(el);
      return { ...c, el, shown: false, w: -1, o: -1 };
    });

    const extents = Array.from({ length: LAYERS }, () => ({ x0: -1, x1: -1 }));
    const setExtent = (i: number, e: { x0: number; x1: number }) => {
      const cur = extents[i];
      if (cur.x0 === e.x0 && cur.x1 === e.x1) return;
      cur.x0 = e.x0;
      cur.x1 = e.x1;
      for (const el of [layerRects[i], lineRects[i]]) {
        if (!el) continue;
        el.setAttribute("x", String(e.x0));
        el.setAttribute("width", String(Math.max(0, e.x1 - e.x0)));
      }
    };
    const moveHead = (x: number, y: number) => {
      gantry.setAttribute("transform", `translate(0 ${y})`);
      head.setAttribute("transform", `translate(${x} ${y})`);
    };

    const last = plan.t.length - 1;
    const total = APPROACH_SECONDS + PRINT_SECONDS + Math.max(RETRACT_SECONDS, COOL_SECONDS);

    // e = 시작부터 지난 시간(초). 노즐 위치와 출력된 영역을 이 값 하나로 정해요.
    const draw = (e: number) => {
      const tp = e - APPROACH_SECONDS; // 출력 진행 시각
      let nx: number, ny: number;
      let curLayer = -1;
      let curExtent = NONE;
      let extruding = false;
      if (tp <= 0) {
        const v = ease(Math.max(0, e / APPROACH_SECONDS));
        nx = PARK_X + (plan.x[0] - PARK_X) * v;
        ny = PARK_Y + (plan.y[0] - PARK_Y) * v;
      } else if (tp < PRINT_SECONDS) {
        let lo = 0, hi = last;
        while (lo < hi) {
          const mid = (lo + hi + 1) >> 1;
          if (plan.t[mid] <= tp) lo = mid;
          else hi = mid - 1;
        }
        const k = lo, k2 = Math.min(last, k + 1);
        const span = plan.t[k2] - plan.t[k];
        const f = span > 0 ? (tp - plan.t[k]) / span : 0;
        nx = plan.x[k] + (plan.x[k2] - plan.x[k]) * f;
        ny = plan.y[k] + (plan.y[k2] - plan.y[k]) * f;
        curLayer = plan.layer[k2];
        extruding = plan.extruding[k2] === 1;
        if (plan.inLayer[k2]) curExtent = curLayer % 2 === 0 ? { x0: 0, x1: nx } : { x0: nx, x1: 2000 };
      } else {
        const v = ease(Math.min(1, (tp - PRINT_SECONDS) / RETRACT_SECONDS));
        nx = plan.x[last] + (PARK_X - plan.x[last]) * v;
        ny = plan.y[last] + (PARK_Y - plan.y[last]) * v;
        curLayer = LAYERS;
      }

      for (let i = 0; i < LAYERS; i++) setExtent(i, i < curLayer ? FULL : i === curLayer ? curExtent : NONE);
      moveHead(nx, ny);
      bead.setAttribute("visibility", extruding ? "visible" : "hidden");

      for (const c of hot) {
        const ex = extents[c.layer];
        const a = Math.max(c.x0, ex.x0);
        const b = Math.min(c.x1, ex.x1);
        const age = Math.max(0, tp - c.t);
        const show = b > a && age < COOL_SECONDS;
        if (show !== c.shown) {
          c.el.setAttribute("visibility", show ? "visible" : "hidden");
          c.shown = show;
        }
        if (!show) continue;
        const w = Math.round((b - a) * 10) / 10;
        if (w !== c.w) {
          c.el.setAttribute("x", String(a));
          c.el.setAttribute("width", String(w));
          c.w = w;
        }
        const o = Math.round((1 - age / COOL_SECONDS) * 100) / 100;
        if (o !== c.o) {
          c.el.setAttribute("opacity", String(o));
          c.o = o;
        }
      }
    };

    let raf = 0;
    let startAt = 0;
    const tick = (now: number) => {
      const e = (now - startAt) / 1000;
      draw(Math.min(e, total));
      raf = e < total ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      cancelAnimationFrame(raf);
      draw(0);
      startAt = performance.now();
      raf = requestAnimationFrame(tick);
    };
    replayRef.current = start;
    start();
    showDone();

    return () => {
      cancelAnimationFrame(raf);
      replayRef.current = () => {};
      hot.forEach((c) => c.el.remove());
    };
  }, []);

  const layers = Array.from({ length: LAYERS }, (_, i) => i);

  return (
    <figure ref={rootRef} className="logo-fdm relative w-full max-w-[clamp(120px,min(85%,calc((100svh-432px)*0.96)),400px)] md:max-w-[min(400px,calc((100svh-12rem)*0.9))]">
      {/* 자바스크립트가 꺼져 있으면 완성된 로고를 그대로 보여줌 */}
      <noscript dangerouslySetInnerHTML={{ __html: "<style>.logo-fdm-material{visibility:visible!important}</style>" }} />
      <button
        type="button"
        onClick={() => replayRef.current()}
        aria-label="하이픈 로고 (HYPHEN) — 누르면 다시 출력해요"
        className="relative block aspect-[1582/1602] w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
      >
        {/* 예전 로고 그림과 같은 크기·비율이 되도록 로고 둘레에 맞춘 화면 범위 */}
        <svg viewBox="209 199 1582 1602" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <clipPath id={clipId}>
              {SHAPES.map((s, i) => ("d" in s ? <path key={i} d={s.d} /> : <circle key={i} cx={s.cx} cy={s.cy} r={s.r} />))}
            </clipPath>
          </defs>

          {/* 출력된 재료: 로고 모양으로 오려낸 층 막대들 (처음엔 완성 상태) */}
          <g className="logo-fdm-material" clipPath={`url(#${clipId})`}>
            {layers.map((i) => (
              <rect key={i} data-layer={i} x={0} y={layerTop(i) - 0.4} width={2000} height={LAYER_H + 0.8} fill="currentColor" />
            ))}
            <g data-hot />
            {/* 층과 층 사이의 가로 적층선 (맨 위 층 위에는 없음) */}
            {layers.slice(0, -1).map((i) => (
              <rect key={i} data-line={i} x={0} y={layerTop(i) - 1.5} width={2000} height={3} fill={LINE_COLOR} opacity={LINE_OPACITY} />
            ))}
          </g>

          {/* 프린터 (정면에서 본 모습): 기둥, 베드, X축 갠트리, 노즐 */}
          <g className="logo-fdm-printer" pointerEvents="none">
            <g opacity={PRINTER_OPACITY} fill="currentColor">
              <rect x={70} y={30} width={18} height={1790} />
              <rect x={1912} y={30} width={18} height={1790} />
              <rect x={150} y={LOGO_BOTTOM} width={1700} height={24} />
              <rect x={110} y={LOGO_BOTTOM + 24} width={1780} height={6} />
            </g>
            <g data-gantry transform={`translate(0 ${PARK_Y})`} opacity={PRINTER_OPACITY} fill="currentColor">
              <rect x={79} y={-104} width={1842} height={16} />
            </g>
            <g data-head transform={`translate(${PARK_X} ${PARK_Y})`}>
              <g opacity={PRINTER_OPACITY} fill="currentColor">
                <rect x={-60} y={-126} width={120} height={60} />
                <rect x={-38} y={-62} width={76} height={36} />
              </g>
              <path d="M-16 -26H16L5 0H-5Z" fill="currentColor" opacity={0.85} />
              <rect data-bead x={-9} y={-2} width={18} height={6} fill={HOT_COLOR} visibility="hidden" />
            </g>
          </g>
        </svg>
      </button>
    </figure>
  );
}
