/**
 * 하이픈 물품 신청 → 구글 시트 저장 (Google Apps Script)
 *
 * 구글 시트의 [확장 프로그램] → [Apps Script] 에 이 내용을 전부 붙여 넣고,
 * setup 을 한 번 실행한 뒤 [배포] → [새 배포] → [웹 앱] 으로 배포해요.
 * 신청이 올 때마다 사이트에 로그인한 부원이 맞는지 Supabase에 확인해요.
 *
 * ※ 이 파일은 GitHub에 공개돼요. 시트 주소나 부원 정보를 여기에 적지 마세요.
 */

// 아래 두 값은 웹사이트에 원래 공개되는 값이에요 (src/lib/supabase.ts 와 같아요)
const SUPABASE_URL = 'https://jzhvhuqsumzijlagzkpt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_q0yZlylc-FvnUSFCewwlCg_RdQX0rwp';

const APP_SHEET = '신청서';
const ITEM_SHEET = '품목';
const STATUSES = ['검토 중', '승인', '반려', '구매 완료'];
// 아래 세 목록은 사이트(src/lib/supply.ts)와 똑같아야 해요
const CATEGORIES = ['필라멘트', '레진', '프린터 부품·소모품', '전자부품', '하드웨어(볼트·베어링 등)', '공구', '소프트웨어·라이선스', '기타'];
const PTYPES = ['개인 프로젝트', '팀 프로젝트', '동아리 공용 (장비·소모품)', '대회·전시 출품', '기타'];
const DELIVERIES = ['회장에게 수령', '본인수령', '과방수령'];
const MAX_ITEMS = 30;

// 칸 순서는 시트에서 바꿔도 되지만, 머리글 이름은 바꾸면 안 돼요
const APP_HEADERS = ['접수번호', '제출 시각', '처리 상태', '운영진 메모', '이름', '연락처', '프로젝트명', '프로젝트 구분',
  '품목 수', '품목 금액', '배송비', '합계', '필요한 날짜', '구매 목적', '기타 메모', '수령 방법',
  '받는 사람', '받는 사람 전화번호', '우편번호', '배송지', '상세주소', '배송 메모', '회원 ID', '요청 ID'];
const ITEM_HEADERS = ['접수번호', '이름', '프로젝트명', '품목명', '분류', '수량', '단가', '금액', '구매 링크', '처리 상태'];

/** 처음 한 번 실행: 시트와 머리글, 처리 상태 목록을 준비해요. 이미 있는 내용은 지우지 않아요. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('구글 시트의 [확장 프로그램] → [Apps Script] 에서 연 화면에서 실행해 주세요.');
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());

  const app = prepareSheet(ss, APP_SHEET, APP_HEADERS);
  const item = prepareSheet(ss, ITEM_SHEET, ITEM_HEADERS);

  const status = app.sheet.getRange(2, app.col['처리 상태'], app.sheet.getMaxRows() - 1, 1);
  status.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
  const colors = { '검토 중': '#fff1d6', '승인': '#d9f5e5', '반려': '#fde0de', '구매 완료': '#dfe6ff' };
  app.sheet.setConditionalFormatRules(STATUSES.map(function (s) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(s).setBackground(colors[s]).setRanges([status]).build();
  }));
  [[app, ['품목 금액', '배송비', '합계']], [item, ['단가', '금액']]].forEach(function (p) {
    p[1].forEach(function (h) {
      p[0].sheet.getRange(2, p[0].col[h], p[0].sheet.getMaxRows() - 1, 1).setNumberFormat('#,##0"원"');
    });
  });
  console.log('준비 완료. 이제 [배포] → [새 배포] 에서 웹 앱으로 배포하세요.');
}

// 시트를 찾거나 만들고, 없는 머리글만 맨 오른쪽에 덧붙여요
function prepareSheet(ss, name, headers) {
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  const width = sheet.getLastColumn();
  const now = width ? sheet.getRange(1, 1, 1, width).getValues()[0].map(String) : [];
  const missing = headers.filter(function (h) { return now.indexOf(h) < 0; });
  if (missing.length) {
    const lack = width + missing.length - sheet.getMaxColumns();
    if (lack > 0) sheet.insertColumnsAfter(sheet.getMaxColumns(), lack);
    sheet.getRange(1, width + 1, 1, missing.length).setValues([missing])
      .setFontWeight('bold').setBackground('#0e3a6b').setFontColor('#ffffff');
  }
  sheet.setFrozenRows(1);
  return openSheet(ss, name);
}

// col = { 머리글: 몇 번째 칸인지 }
function openSheet(ss, name) {
  const sheet = ss.getSheetByName(name);
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
  const col = {};
  headers.forEach(function (h, i) { if (h && !col[h]) col[h] = i + 1; });
  return { sheet: sheet, headers: headers, col: col };
}

/** 주소를 그냥 열었을 때 */
function doGet() {
  return ContentService.createTextOutput('하이픈 물품 신청 저장소가 켜져 있어요. 신청은 하이픈 웹사이트에서 해 주세요.');
}

/** 사이트에서 오는 요청: submit = 신청하기, list = 내 신청, all = 들어온 신청(운영자) */
function doPost(e) {
  let result;
  try {
    const req = JSON.parse(e.postData.contents);
    const member = checkMember(req.token);
    if (req.action === 'submit') result = submitRequest(member, req.data || {});
    else if (req.action === 'list') result = { requests: listRequests(member) };
    else if (req.action === 'all') result = listAllRequests(member);
    else fail('알 수 없는 요청이에요.');
    result.ok = true;
  } catch (err) {
    if (!err.forUser) console.error(err && err.stack || err);
    result = { ok: false, message: err.forUser ? err.message : '시트에 저장하지 못했어요. 잠시 후 다시 시도하고, 계속 안 되면 운영진에게 알려 주세요.' };
  }
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}

// 신청한 사람에게 그대로 보여 줘도 되는 오류
function fail(message) {
  const err = new Error(message);
  err.forUser = true;
  throw err;
}

// 로그인한 부원인지 Supabase에 물어봐요
function checkMember(token) {
  if (typeof token !== 'string' || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(token)) fail('로그인이 필요해요.');
  const ask = function (path) {
    const res = UrlFetchApp.fetch(SUPABASE_URL + path, {
      headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + token }, muteHttpExceptions: true,
    });
    const code = res.getResponseCode();
    if (code === 401 || code === 403) fail('로그인이 끝났어요. 다시 로그인해 주세요.');
    if (code !== 200) throw new Error('Supabase ' + path + ' ' + code);
    return JSON.parse(res.getContentText());
  };
  const id = ask('/auth/v1/user').id;
  const rows = ask('/rest/v1/profiles?select=id,role&id=eq.' + encodeURIComponent(id));
  if (!id || rows.length !== 1) fail('부원만 신청할 수 있어요.');
  return { id: id, role: rows[0].role };
}

function openBook() {
  const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!id) fail('신청서가 아직 준비되지 않았어요. 운영진에게 알려 주세요. (setup 미실행)');
  return SpreadsheetApp.openById(id);
}

function submitRequest(member, d) {
  const t = function (v, max) { return String(v == null ? '' : v).trim().slice(0, max); };
  // 앞에 ' 를 붙이면 시트가 글자 그대로 저장해요 (수식으로 실행되거나 우편번호 앞의 0이 사라지지 않게)
  const text = function (s) { return s ? "'" + s : ''; };
  const whole = function (v, min, max) { const n = Number(v); return Number.isInteger(n) && n >= min && n <= max ? n : null; };

  const f = {
    name: t(d.name, 50), contact: t(d.contact, 100), project: t(d.project, 150), ptype: t(d.ptype, 50),
    needby: t(d.needby, 10), purpose: t(d.purpose, 3000), note: t(d.note, 1500), delivery: t(d.delivery, 20),
    receiver: '', phone: '', postcode: '', address: '', detail: '', memo: '',
  };
  const requestId = t(d.requestId, 36);
  if (!/^[0-9a-f-]{36}$/.test(requestId)) fail('신청서를 새로고침한 뒤 다시 제출해 주세요.');
  if (!f.name || !f.contact || !f.project || !f.purpose) fail('필수 항목을 모두 채워 주세요.');
  if (PTYPES.indexOf(f.ptype) < 0) fail('프로젝트 구분을 골라 주세요.');
  if (DELIVERIES.indexOf(f.delivery) < 0) fail('수령 방법을 골라 주세요.');
  if (f.needby && !/^\d{4}-\d{2}-\d{2}$/.test(f.needby)) fail('필요한 날짜를 다시 골라 주세요.');
  if (d.agree !== true || d.privacy !== true) fail('안내 사항과 개인정보 수집에 동의해 주세요.');
  if (f.delivery === '본인수령') {
    f.receiver = t(d.receiver, 50); f.phone = t(d.phone, 20); f.postcode = t(d.postcode, 5);
    f.address = t(d.address, 300); f.detail = t(d.detail, 200); f.memo = t(d.memo, 200);
    if (!f.receiver || !f.address || !f.detail) fail('받는 사람과 주소를 모두 적어 주세요.');
    if (!/^0\d{1,3}-?\d{3,4}-?\d{4}$/.test(f.phone)) fail('받는 사람 전화번호를 다시 확인해 주세요.');
    if (!/^\d{5}$/.test(f.postcode)) fail('우편번호 5자리를 다시 확인해 주세요.');
  }

  const raw = Array.isArray(d.items) ? d.items : [];
  if (!raw.length) fail('품목을 하나 이상 적어 주세요.');
  if (raw.length > MAX_ITEMS) fail('품목은 한 번에 ' + MAX_ITEMS + '개까지 적을 수 있어요.');
  const items = raw.map(function (it, i) {
    const n = '품목 ' + (i + 1) + ': ';
    const x = { name: t(it && it.name, 200), cat: t(it && it.cat, 50), qty: whole(it && it.qty, 1, 10000), price: whole(it && it.price, 0, 100000000), link: t(it && it.link, 1000) };
    if (!x.name) fail(n + '품목명을 적어 주세요.');
    if (CATEGORIES.indexOf(x.cat) < 0) fail(n + '분류를 골라 주세요.');
    if (x.qty === null) fail(n + '수량은 1 이상의 정수로 적어 주세요.');
    if (x.price === null) fail(n + '단가를 숫자로 적어 주세요.');
    if (!/^https?:\/\/\S+$/i.test(x.link)) fail(n + '구매 링크는 https:// 로 시작하는 주소로 적어 주세요.');
    return x;
  });
  const ship = whole(d.ship || 0, 0, 100000000);
  if (ship === null) fail('배송비를 숫자로 적어 주세요.');
  const sub = items.reduce(function (a, x) { return a + x.qty * x.price; }, 0);

  const ss = openBook();
  const lock = LockService.getScriptLock(); // 동시에 제출해도 접수번호가 겹치지 않게
  if (!lock.tryLock(20000)) fail('지금 신청이 몰려 있어요. 잠시 후 다시 제출해 주세요.');
  try {
    const app = openSheet(ss, APP_SHEET), item = openSheet(ss, ITEM_SHEET);
    const rows = readRows(app);
    // 인터넷이 끊겨 같은 신청서를 다시 보낸 경우: 두 번 저장하지 않고 처음 번호를 알려 줘요
    const same = rows.filter(function (r) { return r['요청 ID'] === requestId && r['회원 ID'] === member.id; })[0];
    if (same) return { no: same['접수번호'], total: same['합계'] };

    const last = rows.reduce(function (m, r) { const k = /-(\d+)$/.exec(String(r['접수번호'])); return k ? Math.max(m, Number(k[1])) : m; }, 0);
    const now = new Date();
    const no = 'H' + Utilities.formatDate(now, 'Asia/Seoul', 'yyMMdd') + '-' + String(last + 1).padStart(3, '0');
    const L = function (s, h) { return columnLetter(s.col[h]); };
    const statusFormula = '=IFERROR(INDEX(\'' + APP_SHEET + '\'!' + L(app, '처리 상태') + ':' + L(app, '처리 상태') +
      ', MATCH(INDIRECT("' + L(item, '접수번호') + '"&ROW()), \'' + APP_SHEET + '\'!' + L(app, '접수번호') + ':' + L(app, '접수번호') + ', 0)), "")';

    addRows(item, items.map(function (x) {
      return { '접수번호': no, '이름': text(f.name), '프로젝트명': text(f.project), '품목명': text(x.name), '분류': x.cat,
        '수량': x.qty, '단가': x.price, '금액': x.qty * x.price, '구매 링크': text(x.link), '처리 상태': statusFormula };
    }));
    addRows(app, [{ '접수번호': no, '제출 시각': now, '처리 상태': STATUSES[0], '이름': text(f.name), '연락처': text(f.contact),
      '프로젝트명': text(f.project), '프로젝트 구분': f.ptype, '품목 수': items.length, '품목 금액': sub, '배송비': ship, '합계': sub + ship,
      '필요한 날짜': f.needby, '구매 목적': text(f.purpose), '기타 메모': text(f.note), '수령 방법': f.delivery,
      '받는 사람': text(f.receiver), '받는 사람 전화번호': text(f.phone), '우편번호': text(f.postcode), '배송지': text(f.address),
      '상세주소': text(f.detail), '배송 메모': text(f.memo), '회원 ID': text(member.id), '요청 ID': text(requestId) }]);
    SpreadsheetApp.flush();
    return { no: no, total: sub + ship };
  } finally {
    lock.releaseLock();
  }
}

// 내 신청: 본인이 낸 것만, 연락처·주소·운영진 메모는 빼고 돌려줘요
function listRequests(member) {
  const ss = openBook();
  return summarize(ss, readRows(openSheet(ss, APP_SHEET)).filter(function (r) { return r['회원 ID'] === member.id; }));
}

// 들어온 신청: 운영자에게만. 신청마다 시트의 그 줄로 가는 링크를 붙여요
function listAllRequests(member) {
  if (member.role !== 'admin') fail('운영자만 볼 수 있어요.');
  const ss = openBook();
  const app = openSheet(ss, APP_SHEET);
  const rows = readRows(app).filter(function (r) { return r['접수번호']; });
  const url = 'https://docs.google.com/spreadsheets/d/' + ss.getId() + '/edit#gid=' + app.sheet.getSheetId();
  const list = summarize(ss, rows);
  rows.reverse().forEach(function (r, i) {
    list[i].name = String(r['이름']);
    list[i].url = url + '&range=A' + r.row;
  });
  return { requests: list, sheetUrl: url };
}

// 화면에 보여 줄 내용만 골라요 (최근 신청이 위로)
function summarize(ss, rows) {
  if (!rows.length) return [];
  const items = readRows(openSheet(ss, ITEM_SHEET));
  return rows.slice().reverse().map(function (r) {
    return {
      no: r['접수번호'], project: String(r['프로젝트명']), status: r['처리 상태'] || STATUSES[0], total: Number(r['합계']) || 0, delivery: r['수령 방법'],
      date: r['제출 시각'] instanceof Date ? Utilities.formatDate(r['제출 시각'], 'Asia/Seoul', 'yyyy.MM.dd') : '',
      items: items.filter(function (x) { return x['접수번호'] === r['접수번호']; }).map(function (x) { return { name: String(x['품목명']), qty: x['수량'] }; }),
    };
  });
}

function readRows(s) {
  const n = s.sheet.getLastRow() - 1;
  if (n < 1) return [];
  return s.sheet.getRange(2, 1, n, s.headers.length).getValues().map(function (row, i) {
    const o = { row: i + 2 }; // 시트에서 몇 번째 줄인지
    Object.keys(s.col).forEach(function (h) { o[h] = row[s.col[h] - 1]; });
    return o;
  });
}

function addRows(s, list) {
  const start = s.sheet.getLastRow() + 1;
  const lack = start + list.length - 1 - s.sheet.getMaxRows();
  if (lack > 0) s.sheet.insertRowsAfter(s.sheet.getMaxRows(), lack);
  s.sheet.getRange(start, 1, list.length, s.headers.length).setValues(list.map(function (o) {
    return s.headers.map(function (h, i) { return s.col[h] === i + 1 && h in o ? o[h] : ''; });
  }));
}

function columnLetter(n) {
  let s = '';
  for (; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s;
  return s;
}
