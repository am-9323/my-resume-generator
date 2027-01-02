import type { RirekishoContent } from './rirekisho.types.js';

/** レイアウトを確かめるための固定データ。人物・学校・会社はすべて架空 */
export const SAMPLE_RIREKISHO: RirekishoContent = {
  createdOn: '令和9年1月2日',
  name: '見本　花子',
  nameKana: 'みほん　はなこ',
  birthDate: '平成7年5月15日',
  age: 31,
  gender: '女',
  address: {
    postalCode: '000-0000',
    address: '東京都見本区架空町1丁目2番3号　サンプルハイツ405号室',
    addressKana: 'とうきょうとみほんくかくうちょう　さんぷるはいつ',
    phone: '000-0000-0000',
    email: 'hanako@example.com',
  },
  contact: {
    postalCode: '000-0001',
    address: '神奈川県例示市試作台4丁目5番6号',
    addressKana: 'かながわけんれいじししさくだい',
    phone: '000-000-0000',
  },
  history: [
    { text: '学歴', align: 'center' },
    {
      year: '平成23',
      month: '4',
      text: '架空県立見本高等学校　普通科　入学',
    },
    {
      year: '平成26',
      month: '3',
      text: '架空県立見本高等学校　普通科　卒業',
    },
    {
      year: '平成26',
      month: '4',
      text: '例示大学　工学部　情報工学科　入学',
    },
    {
      year: '平成30',
      month: '3',
      text: '例示大学　工学部　情報工学科　卒業',
    },
    { text: '職歴', align: 'center' },
    { year: '平成30', month: '4', text: '株式会社サンプルシステム　入社' },
    { year: '令和3', month: '9', text: '一身上の都合により退職' },
    { year: '令和3', month: '10', text: '架空テクノロジー株式会社　入社' },
    { text: '現在に至る' },
    { text: '以上', align: 'right' },
  ],
  licenses: [
    { year: '平成26', month: '8', text: '普通自動車第一種運転免許　取得' },
    { year: '平成29', month: '11', text: '基本情報技術者試験　合格' },
    { year: '令和2', month: '12', text: '応用情報技術者試験　合格' },
  ],
  appeal:
    '業務システムの開発に約8年携わり、要件の整理から設計、実装、運用までを担当してきました。利用者の声を聞いて小さく改善を重ねる進め方を大切にしています。\n\n前職では、手作業だった集計業務の自動化を提案し、月に20時間かかっていた作業を1時間に短縮しました。貴社でも、現場の課題を見つけて形にする力を生かしたいと考えています。\n\n特技：複雑な手順を図に整理して説明すること\n好きな学科：数学',
  requests: [
    '職種：バックエンドエンジニアを希望します。',
    '勤務地：東京都内、または在宅勤務を希望します。',
    'そのほかの条件は、貴社の規定に従います。',
  ],
};
