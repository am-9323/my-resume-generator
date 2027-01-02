/** 履歴書に印字する内容。日付などは、印字する形の文字列にしてから渡す */
export interface RirekishoContent {
  /** 作成日（例：令和9年1月2日） */
  createdOn: string;
  name: string;
  nameKana: string;
  /** 生年月日（例：平成7年5月15日） */
  birthDate: string;
  age: number;
  /** 任意。未記載なら空欄で出す */
  gender?: string;
  address: ContactContent;
  /** 現住所以外に連絡を希望する場合だけ */
  contact?: ContactContent;
  history: HistoryRow[];
  licenses: HistoryRow[];
  /** 志望の動機、特技、好きな学科、アピールポイントなど */
  appeal: string;
  /** 本人希望記入欄。1要素が1行 */
  requests: string[];
}

export interface ContactContent {
  postalCode: string;
  address: string;
  addressKana: string;
  phone: string;
  email?: string;
}

export interface HistoryRow {
  year?: string;
  month?: string;
  text: string;
  /** 「学歴」「職歴」の見出しは中央、「以上」は右に寄せる */
  align?: 'center' | 'right';
}
