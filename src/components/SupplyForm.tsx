"use client";

import { useEffect, useRef, useState } from "react";
import { categories, deliveries, MAX_ITEMS, projectTypes, SELF, submitSupply, SupplyError, won } from "@/lib/supply";
import AddressSearch from "./AddressSearch";
import { Field, Message, SubmitButton } from "./AuthForm";
import type { Profile } from "./AuthProvider";

type Item = { key: number; name: string; cat: string; qty: string; price: string; link: string };
const newItem = (key: number): Item => ({ key, name: "", cat: categories[0], qty: "1", price: "", link: "" });

const emptyRequest = { project: "", ptype: projectTypes[0], ship: "0", needby: "", purpose: "", note: "" };
const emptyPersonal = { contact: "", delivery: "", receiver: "", phone: "", postcode: "", address: "", detail: "", memo: "" };

// 쓰던 내용은 이 기기에 임시로 저장해요. 연락처와 주소는 개인정보라서 저장하지 않아요.
type Draft = { request: typeof emptyRequest; items: Item[] };
const draftKey = (id: string) => `hyphen-supply-${id}`;
function loadDraft(id: string): Draft {
  try {
    const d = JSON.parse(localStorage.getItem(draftKey(id)) ?? "null");
    if (d?.items?.length) return { request: { ...emptyRequest, ...d.request }, items: d.items };
  } catch {}
  return { request: emptyRequest, items: [newItem(1)] };
}

const inputStyle = "mt-2 block w-full border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink focus:ring-1 focus:ring-ink";

export default function SupplyForm({ profile, onDone }: { profile: Profile; onDone: (result: { no: string; total: number }) => void }) {
  const [draft, setDraft] = useState(() => loadDraft(profile.id));
  const [name, setName] = useState(profile.name);
  const [personal, setPersonal] = useState(emptyPersonal);
  const [searching, setSearching] = useState(false);
  const [typeAddress, setTypeAddress] = useState(false); // 주소 검색이 안 열릴 때만 직접 적기
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const sent = useRef({ body: "", id: "" });
  const detailRef = useRef<HTMLInputElement>(null);

  const { request, items } = draft;
  const self = personal.delivery === SELF;
  const sub = items.reduce((sum, x) => sum + Number(x.qty) * Number(x.price), 0);
  const total = sub + Number(request.ship);

  useEffect(() => {
    try {
      localStorage.setItem(draftKey(profile.id), JSON.stringify(draft));
    } catch {}
  }, [draft, profile.id]);

  const setItems = (next: Item[]) => setDraft({ request, items: next });
  const req = (key: keyof typeof emptyRequest) => ({
    value: request[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setDraft({ items, request: { ...request, [key]: e.target.value } }),
  });
  const per = (key: keyof typeof emptyPersonal) => ({
    value: personal[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setPersonal({ ...personal, [key]: e.target.value }),
  });
  const itemField = (item: Item, key: keyof Omit<Item, "key">) => ({
    value: item[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setItems(items.map((x) => (x.key === item.key ? { ...x, [key]: e.target.value } : x))),
  });

  function check(e: React.FormEvent) {
    e.preventDefault();
    if (self && (!/^\d{5}$/.test(personal.postcode) || !personal.address.trim())) return setMessage("주소 찾기를 눌러 배송지를 골라 주세요.");
    setMessage("");
    setConfirming(true);
  }

  async function send() {
    const delivery = self ? personal : { ...emptyPersonal, contact: personal.contact, delivery: personal.delivery };
    const data = {
      ...request,
      ...delivery,
      name,
      items: items.map((x) => ({ name: x.name, cat: x.cat, qty: Number(x.qty), price: Number(x.price), link: x.link.trim() })),
      agree: true, // 두 동의 칸을 체크해야만 여기까지 올 수 있어요
      privacy: true,
    };
    // 같은 내용을 다시 보내면 같은 번호표를 써서, 시트에 두 번 저장되지 않게 해요
    const body = JSON.stringify(data);
    if (sent.current.body !== body) sent.current = { body, id: crypto.randomUUID() };
    setBusy(true);
    try {
      const result = await submitSupply({ ...data, requestId: sent.current.id });
      localStorage.removeItem(draftKey(profile.id));
      onDone(result);
    } catch (error) {
      setMessage(
        error instanceof SupplyError
          ? error.message
          : "제출됐는지 확인하지 못했어요. 내용을 바꾸지 말고 다시 제출해 주세요. 이미 저장됐어도 두 번 저장되지 않아요.",
      );
      setBusy(false);
      setConfirming(false);
    }
  }

  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
  return (
    <form method="post" onSubmit={check} className="grid items-start gap-10 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0 space-y-12">
        <Group title="신청자 정보">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="이름" autoComplete="name" maxLength={50} value={name} onChange={(e) => setName(e.target.value)} />
            <Field label="연락처 (전화번호 또는 카톡 ID)" maxLength={100} {...per("contact")} />
            <Field label="프로젝트명" maxLength={150} placeholder="예: 로봇팔 그리퍼 시제품" {...req("project")} />
            <Select label="프로젝트 구분" options={projectTypes} {...req("ptype")} />
          </div>
        </Group>

        <Group title="구매 품목" hint="품목마다 수량, 단가, 구매 링크를 적어 주세요. 같은 쇼핑몰이어도 품목이 다르면 나눠서 적어 주세요.">
          <div className="space-y-5">
            {items.map((item, i) => (
              <fieldset key={item.key} className="border border-ink/30 p-5">
                <div className="flex items-baseline justify-between">
                  <p className="font-extrabold">품목 {i + 1}</p>
                  {items.length > 1 && (
                    <button type="button" aria-label={`품목 ${i + 1} 빼기`} onClick={() => setItems(items.filter((x) => x !== item))} className="cursor-pointer text-sm font-bold text-red-700 underline underline-offset-4 dark:text-red-400">빼기</button>
                  )}
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="col-span-2"><Field label="품목명" maxLength={200} placeholder="예: eSUN PETG 1kg 블랙" {...itemField(item, "name")} /></div>
                  <div className="col-span-2"><Select label="분류" options={categories} {...itemField(item, "cat")} /></div>
                  <Field label="수량" type="number" inputMode="numeric" min={1} max={10000} step={1} {...itemField(item, "qty")} />
                  <Field label="단가 (원)" type="number" inputMode="numeric" min={0} max={100000000} step={1} {...itemField(item, "price")} />
                  <div className="col-span-2"><Field label="구매 링크" type="url" pattern="https?://\S+" title="https:// 로 시작하는 주소" maxLength={1000} placeholder="https://" {...itemField(item, "link")} /></div>
                </div>
                <p className="mt-4 text-right font-bold">{won(Number(item.qty) * Number(item.price))}</p>
              </fieldset>
            ))}
          </div>
          {items.length < MAX_ITEMS && (
            <button type="button" onClick={() => setItems([...items, newItem(Math.max(...items.map((x) => x.key)) + 1)])} className="mt-4 w-full cursor-pointer border border-dashed border-ink/50 py-4 font-bold hover:bg-ink hover:text-paper">+ 품목 추가</button>
          )}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="배송비 (원)" type="number" inputMode="numeric" min={0} max={100000000} step={1} {...req("ship")} />
            <Field label="필요한 날짜 (선택)" type="date" required={false} min={today} hint="이 날짜까지 받아야 한다면 적어 주세요." {...req("needby")} />
          </div>
        </Group>

        <Group title="수령 방법">
          <Select label="물품을 어떻게 받을까요?" options={deliveries} placeholder="선택해 주세요" {...per("delivery")} />
          {self && (
            <div className="mt-6 space-y-5 border-l-2 border-accent pl-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="받는 사람" autoComplete="name" maxLength={50} {...per("receiver")} />
                <Field label="받는 사람 전화번호" type="tel" autoComplete="tel" pattern="0\d{1,3}-?\d{3,4}-?\d{4}" title="예: 010-1234-5678" placeholder="010-1234-5678" {...per("phone")} />
              </div>
              <div className="flex items-end gap-3">
                <div className="w-36"><Field label="우편번호" readOnly={!typeAddress} inputMode="numeric" maxLength={5} {...per("postcode")} /></div>
                <button type="button" onClick={() => setSearching(!searching)} className="cursor-pointer border border-ink bg-ink px-5 py-3 font-bold text-paper hover:opacity-85">{searching ? "닫기" : "주소 찾기"}</button>
              </div>
              {searching && (
                <AddressSearch
                  onPick={(postcode, address) => {
                    setPersonal({ ...personal, postcode, address });
                    setSearching(false);
                    detailRef.current?.focus();
                  }}
                  onFail={() => {
                    setSearching(false);
                    setTypeAddress(true);
                    setMessage("주소 검색이 열리지 않아요. 우편번호와 주소를 직접 적어 주세요.");
                  }}
                />
              )}
              <Field label="주소" readOnly={!typeAddress} maxLength={300} {...per("address")} />
              <Field label="상세주소" ref={detailRef} autoComplete="off" maxLength={200} placeholder="예: 101동 1203호" hint="동·호수나 층까지 적어 주세요. 없으면 '없음'이라고 적어 주세요." {...per("detail")} />
              <Field label="배송 메모 (선택)" required={false} maxLength={200} placeholder="예: 문 앞에 놓아 주세요" {...per("memo")} />
            </div>
          )}
        </Group>

        <Group title="구매 목적">
          <label className="block">
            <span className="text-sm font-semibold text-ink/80">왜 필요한가요? 어디에 쓰이나요?</span>
            <textarea required rows={6} maxLength={3000} className={inputStyle} placeholder="예: 그리퍼 손가락을 TPU로 출력해 물체가 미끄러지지 않게 하려고 합니다." {...req("purpose")} />
            <span className="mt-1 block text-sm text-ink/60">어떤 부품을 만들지, 어떤 장비로 만들지, 남는 재료는 어떻게 할지 적어 주면 검토가 빨라요.</span>
          </label>
          <label className="mt-5 block">
            <span className="text-sm font-semibold text-ink/80">기타 메모 (선택)</span>
            <textarea rows={3} maxLength={1500} className={inputStyle} placeholder="대신 사도 되는 제품, 동아리에 이미 있는지 확인한 내용 등" {...req("note")} />
          </label>
        </Group>

        <Group title="확인과 동의">
          <div className="space-y-5">
            <Check>구매한 물품의 영수증을 제출하고, 공용 물품은 프로젝트가 끝나면 HYPHEN에 반납하겠습니다.</Check>
            <Check>
              개인정보 수집에 동의합니다.
              <span className="mt-1 block text-sm leading-relaxed text-ink/60">
                이름과 연락처{self && ", 받는 사람의 이름·전화번호·주소"}를 물품 구매와 전달에만 씁니다. 운영진만 볼 수 있고, 전달과 영수증 정리가 끝나면 지웁니다.
                동의하지 않을 수 있지만, 그러면 신청서를 제출할 수 없어요.
              </span>
            </Check>
          </div>
        </Group>
      </div>

      <aside className="border border-ink lg:sticky lg:top-32">
        <div className="bg-paper-dark p-5">
          <p className="text-sm font-semibold text-ink/60">신청 금액 합계</p>
          <p className="mt-1 text-4xl font-extrabold tracking-tight">{won(total)}</p>
        </div>
        <dl className="grid grid-cols-2 gap-y-2 p-5 text-sm">
          <dt className="text-ink/60">품목 수</dt><dd className="text-right font-bold">{items.length}개</dd>
          <dt className="text-ink/60">품목 금액</dt><dd className="text-right font-bold">{won(sub)}</dd>
          <dt className="text-ink/60">배송비</dt><dd className="text-right font-bold">{won(Number(request.ship))}</dd>
        </dl>
        <div className="space-y-3 p-5 pt-0">
          <Message text={message} />
          <SubmitButton busy={busy}>신청서 제출</SubmitButton>
        </div>
      </aside>

      {confirming && (
        <Confirm busy={busy} onCancel={() => setConfirming(false)} onSend={send}>
          {self ? (
            <>
              <h2 className="text-2xl font-extrabold tracking-tight">이 주소로 보내면 될까요?</h2>
              <p className="mt-4 break-words border border-ink/30 p-4 leading-relaxed">
                <b>{personal.receiver}</b> · {personal.phone}<br />
                ({personal.postcode}) {personal.address}<br />
                <b>{personal.detail}</b>
                {personal.memo && <><br />메모: {personal.memo}</>}
              </p>
            </>
          ) : (
            <h2 className="text-2xl font-extrabold tracking-tight">신청서를 제출할까요?</h2>
          )}
          <p className="mt-4 text-ink/70">{personal.delivery} · 품목 {items.length}개 · 합계 <b className="text-ink">{won(total)}</b></p>
        </Confirm>
      )}
    </form>
  );
}

function Group({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="border-b border-ink pb-3 text-xl font-extrabold">{title}</h2>
      {hint && <p className="mt-3 text-sm text-ink/60">{hint}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Select({ label, options, placeholder, ...select }: { label: string; options: string[]; placeholder?: string } & React.ComponentProps<"select">) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink/80">{label}</span>
      <select required {...select} className={inputStyle}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

function Check({ children }: { children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-brand" />
      <span>{children}</span>
    </label>
  );
}

function Confirm({ busy, onCancel, onSend, children }: { busy: boolean; onCancel: () => void; onSend: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault(); // 제출하는 동안에는 닫히지 않게
        if (!busy) onCancel();
      }}
      className="m-auto w-[min(30rem,calc(100vw-2rem))] border border-t-4 border-ink border-t-accent bg-paper p-7 text-ink backdrop:bg-black/50"
    >
      {children}
      <div className="mt-7 grid grid-cols-2 gap-3 font-bold">
        <button type="button" disabled={busy} onClick={onCancel} className="cursor-pointer border border-ink/30 py-3.5 hover:bg-ink hover:text-paper disabled:opacity-50">고치기</button>
        <button type="button" disabled={busy} onClick={onSend} className="cursor-pointer bg-brand py-3.5 text-white hover:bg-brand-dark disabled:cursor-progress disabled:opacity-60">{busy ? "제출하는 중…" : "맞아요, 제출"}</button>
      </div>
    </dialog>
  );
}
