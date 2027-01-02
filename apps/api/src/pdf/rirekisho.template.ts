import { escapeHtml } from './html.js';
import { mm, pt } from './layout-scale.js';
import type {
  ContactContent,
  HistoryRow,
  RirekishoContent,
} from './rirekisho.types.js';

export const RIREKISHO_FONT_FAMILY = 'Rirekisho Mincho';

/** 様式例の行数 */
const HISTORY_ROWS_PAGE_1 = 15;
const HISTORY_ROWS_PAGE_2 = 7;
const LICENSE_ROWS = 6;
const REQUEST_ROWS = 4;

/** 履歴書の HTML を組み立てる。寸法は厚生労働省の様式例（2021年）に合わせている */
export function renderRirekisho(
  content: RirekishoContent,
  fontUrl: string,
): string {
  const history = padRows(
    content.history,
    HISTORY_ROWS_PAGE_1 + HISTORY_ROWS_PAGE_2,
    '学歴・職歴',
  );
  const licenses = padRows(content.licenses, LICENSE_ROWS, '免許・資格');

  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>履歴書</title>
<style>${styles(fontUrl)}</style>
</head>
<body>
<section class="page">
  <h1 class="title">履　歴　書</h1>
  <p class="created-on">${escapeHtml(content.createdOn)}現在</p>
  ${photoFrame()}
  ${personalBlock(content)}
  <div class="block history-1">
    ${historyTable('学　歴・職　歴（各別にまとめて書く）', history.slice(0, HISTORY_ROWS_PAGE_1))}
  </div>
  <p class="footnote">※「性別」欄：記載は任意です。未記載とすることも可能です。</p>
</section>
<section class="page">
  <div class="block history-2">
    ${historyTable('学　歴・職　歴（各別にまとめて書く）', history.slice(HISTORY_ROWS_PAGE_1))}
    ${historyTable('免　許・資　格', licenses)}
  </div>
  <div class="block appeal">
    <h2 class="appeal-heading">志望の動機、特技、好きな学科、アピールポイントなど</h2>
    <p class="appeal-body">${escapeHtml(content.appeal)}</p>
  </div>
  <div class="block requests">
    <h2 class="requests-heading">本人希望記入欄<small>（特に給料・職種・勤務時間・勤務地・その他についての希望などがあれば記入）</small></h2>
    ${requestRows(content.requests)}
  </div>
</section>
</body>
</html>`;
}

/**
 * 足りない行を空行で埋める。
 * 多すぎる場合は、内容が欠けた PDF を作らないようにエラーにする（行数の調整は #25 で作る）
 */
function padRows(
  rows: HistoryRow[],
  count: number,
  label: string,
): HistoryRow[] {
  if (rows.length > count) {
    throw new Error(`${label}が${count}行に収まりません（${rows.length}行）`);
  }
  return [
    ...rows,
    ...Array.from({ length: count - rows.length }, () => ({ text: '' })),
  ];
}

function photoFrame(): string {
  return `<div class="photo">
    <p class="photo-title">写真をはる位置</p>
    <p>写真をはる必要が<br>ある場合<br>1. 縦 36～40mm<br>　 横 24～30mm<br>2.本人単身胸から上<br>3.裏面のりづけ</p>
  </div>`;
}

function personalBlock(content: RirekishoContent): string {
  return `<div class="name">
    <p class="kana">ふりがな　${escapeHtml(content.nameKana)}</p>
    <div class="name-body">
      <span>氏　　名</span>
      <p class="name-value">${escapeHtml(content.name)}</p>
    </div>
  </div>
  <div class="birth">
    <p class="birth-date">${escapeHtml(content.birthDate)}生　（満　${content.age}　歳）</p>
    <p class="gender"><span>※性別</span><span class="gender-value">${escapeHtml(content.gender ?? '')}</span></p>
  </div>
  ${contactBlock('address', '現住所', content.address)}
  ${contactBlock('contact', '連絡先', content.contact, '（現住所以外に連絡を希望する場合のみ記入）')}`;
}

function contactBlock(
  className: string,
  label: string,
  contact?: ContactContent,
  note = '',
): string {
  return `<div class="contact-block ${className}">
    <div class="contact-main">
      <p class="kana">ふりがな　${escapeHtml(contact?.addressKana ?? '')}</p>
      <div class="contact-body">
        <p class="contact-label"><span>${label}　〒${escapeHtml(contact?.postalCode ?? '')}</span><small>${note}</small></p>
        <p class="contact-value">${escapeHtml(contact?.address ?? '')}</p>
      </div>
    </div>
    <div class="contact-side">
      <p>電話</p>
      <p>${escapeHtml(contact?.phone ?? '')}</p>
      <p class="email">${escapeHtml(contact?.email ?? '')}</p>
    </div>
  </div>`;
}

function historyTable(heading: string, rows: HistoryRow[]): string {
  const body = rows
    .map(
      ({ year = '', month = '', text, align = 'left' }) => `<div class="row">
      <span class="year">${escapeHtml(year)}</span>
      <span class="month">${escapeHtml(month)}</span>
      <span class="text ${align}">${escapeHtml(text)}</span>
    </div>`,
    )
    .join('');

  return `<div class="row heading">
      <span class="year">年</span><span class="month">月</span><span class="text center">${heading}</span>
    </div>${body}`;
}

function requestRows(requests: string[]): string {
  return padRows(
    requests.map((text) => ({ text })),
    REQUEST_ROWS,
    '本人希望記入欄',
  )
    .map(({ text }) => `<p class="request-row">${escapeHtml(text)}</p>`)
    .join('');
}

/**
 * 寸法は、様式例の PDF から読み取った罫線の座標（mm）。
 * 様式例は A3 横1枚に2ページ分が並ぶので、A4 の左右中央に来るように横位置だけずらした。
 */
function styles(fontUrl: string): string {
  const thick = `${mm(0.34)} solid #000`;
  const thin = `${mm(0.07)} solid #000`;

  return `
@font-face {
  font-family: '${RIREKISHO_FONT_FAMILY}';
  src: url('${fontUrl}') format('truetype');
}
@page { margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: ${pt(11)}/1.3 '${RIREKISHO_FONT_FAMILY}'; color: #000; }
h1, h2 { font-weight: normal; }
.page { position: relative; width: ${mm(210)}; height: ${mm(296.9)}; overflow: hidden; }
.page + .page { break-before: page; }
.page > * { position: absolute; }

.title { left: ${mm(20)}; top: ${mm(27)}; font-size: ${pt(20)}; letter-spacing: ${mm(-1.1)}; }
.created-on { right: ${mm(68.5)}; top: ${mm(31)}; }
.photo {
  left: ${mm(150.1)}; top: ${mm(27.7)}; width: ${mm(30)}; height: ${mm(40)};
  padding: ${mm(5)} ${mm(1.5)} 0; border: ${mm(0.2)} dashed #888; font-size: ${pt(8)}; white-space: nowrap;
}
.photo-title { margin-bottom: ${mm(3.7)}; text-align: center; }

.kana {
  display: flex; align-items: center; height: ${mm(5.37)}; padding-left: ${mm(2.5)};
  border-bottom: ${thin}; font-size: ${pt(10)}; white-space: nowrap;
}
.name {
  left: ${mm(18.76)}; top: ${mm(38.87)}; width: ${mm(115.75)}; height: ${mm(33.15)};
  border: ${thick};
}
.name-body { padding: ${mm(0.5)} ${mm(2.5)}; }
.name-value { margin-top: ${mm(3)}; padding-left: ${mm(17)}; font-size: ${pt(22)}; }
.birth {
  display: flex; left: ${mm(18.76)}; top: ${mm(71.68)}; width: ${mm(172.48)}; height: ${mm(9.44)};
  border: ${thick};
}
.birth-date {
  display: flex; align-items: center; justify-content: center;
  width: ${mm(115.41)}; border-right: ${thick};
}
.gender { display: flex; flex: 1; padding-left: ${mm(0.5)}; }
.gender-value { flex: 1; align-self: center; padding-right: ${mm(12)}; text-align: center; }

.contact-block {
  display: flex; left: ${mm(18.76)}; width: ${mm(172.48)}; height: ${mm(23.04)};
  border: ${thick};
}
.address { top: ${mm(80.78)}; }
.contact { top: ${mm(103.47)}; }
.contact-main { width: ${mm(136.83)}; border-right: ${thick}; }
.contact-body { padding: ${mm(0.5)} 0 0 ${mm(2.5)}; }
.contact-label { display: flex; align-items: center; justify-content: space-between; }
.contact-label small { font-size: ${pt(9)}; }
.contact-value { padding: ${mm(2)} ${mm(2)} 0; font-size: ${pt(12)}; }
.contact-side { flex: 1; padding: ${mm(1)} ${mm(1)} 0 ${mm(2.5)}; }
.contact-side p + p { margin-top: ${mm(1)}; }
.email { font-size: ${pt(8)}; overflow-wrap: anywhere; }

.block { left: ${mm(18.76)}; width: ${mm(172.48)}; border: ${thick}; }
.history-1 { top: ${mm(129.98)}; height: ${mm(144.25)}; }
.history-2 { top: ${mm(27.61)}; height: ${mm(133.7)}; }
.row { display: flex; height: ${mm(9.086)}; }
.row + .row { border-top: ${thick}; }
.row.heading { height: ${mm(7.62)}; }
.row.heading:first-child { height: ${mm(7.28)}; }
.row > span { display: flex; align-items: center; }
.row .year { justify-content: center; width: ${mm(19.34)}; border-right: ${thin}; }
.row .month { justify-content: center; width: ${mm(9.4)}; border-right: ${thick}; }
.row .text { flex: 1; padding: 0 ${mm(3)}; white-space: nowrap; }
.row .center { justify-content: center; }
.row .right { justify-content: flex-end; }

.appeal { top: ${mm(164.79)}; height: ${mm(61.56)}; }
.appeal-heading {
  display: flex; align-items: center; height: ${mm(7.19)}; padding-left: ${mm(4)};
  border-bottom: ${thick}; font-size: ${pt(10)};
}
.appeal-body { padding: ${mm(2)} ${mm(3)}; font-size: ${pt(10)}; line-height: 1.5; white-space: pre-wrap; }
.requests { top: ${mm(229.82)}; height: ${mm(44.41)}; }
.requests-heading {
  display: flex; align-items: center; height: ${mm(7.66)}; padding-left: ${mm(2.5)};
  border-bottom: ${thick}; font-size: ${pt(10.5)}; white-space: nowrap;
}
.requests-heading small { font-size: ${pt(9)}; }
.request-row { display: flex; align-items: center; height: ${mm(9.1)}; padding: 0 ${mm(3)}; }
.request-row:first-of-type { height: ${mm(8.76)}; }
.request-row + .request-row { border-top: ${thick}; }
.footnote { left: ${mm(19.5)}; top: ${mm(277)}; font-size: ${pt(8)}; }
`;
}
