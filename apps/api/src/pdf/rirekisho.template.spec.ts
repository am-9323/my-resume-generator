import { SAMPLE_RIREKISHO } from './rirekisho.sample.js';
import { renderRirekisho } from './rirekisho.template.js';

const FONT_URL = 'data:font/ttf;base64,';

describe('renderRirekisho', () => {
  it('様式例にある欄がすべてそろっている', () => {
    const html = renderRirekisho(SAMPLE_RIREKISHO, FONT_URL);

    for (const label of [
      '履　歴　書',
      '令和9年1月2日現在',
      '写真をはる位置',
      'ふりがな',
      '氏　　名',
      '生　（満　',
      '※性別',
      '現住所　〒',
      '連絡先　〒',
      '電話',
      '学　歴・職　歴（各別にまとめて書く）',
      '免　許・資　格',
      '志望の動機、特技、好きな学科、アピールポイントなど',
      '本人希望記入欄',
      '※「性別」欄：記載は任意です。',
    ]) {
      expect(html).toContain(label);
    }
  });

  it('内容が少なくても、行数は様式例と同じになる', () => {
    const html = renderRirekisho(
      { ...SAMPLE_RIREKISHO, history: [], licenses: [], requests: [] },
      FONT_URL,
    );

    expect(html.match(/class="row"/g)).toHaveLength(15 + 7 + 6);
    expect(html.match(/class="request-row"/g)).toHaveLength(4);
  });

  it('任意の項目がなくても作れる', () => {
    const html = renderRirekisho(
      { ...SAMPLE_RIREKISHO, gender: undefined, contact: undefined },
      FONT_URL,
    );

    expect(html).not.toContain('undefined');
  });

  it('行数を超えたら、内容を欠かさずエラーにする', () => {
    const licenses = Array.from({ length: 7 }, () => ({ text: '資格' }));

    expect(() =>
      renderRirekisho({ ...SAMPLE_RIREKISHO, licenses }, FONT_URL),
    ).toThrow('免許・資格が6行に収まりません（7行）');
  });

  it('入力された記号を HTML として解釈しない', () => {
    const html = renderRirekisho(
      { ...SAMPLE_RIREKISHO, name: '<b>"A" & \'B\'</b>' },
      FONT_URL,
    );

    expect(html).toContain(
      '&lt;b&gt;&quot;A&quot; &amp; &#39;B&#39;&lt;/b&gt;',
    );
  });
});
