/**
 * レイアウトを実寸の何倍で組むか。PDF にするときに同じ倍率で縮める。
 *
 * Chromium は線の太さを 1px（約0.26mm）単位に丸めるため、実寸で組むと
 * 様式例の太線（0.34mm）と細線（0.04mm）が同じ太さになる。
 * 大きく組んで縮めると、丸めの単位も小さくなり、太さの違いが残る。
 */
export const LAYOUT_SCALE = 4;

/** 仕上がりの寸法（mm）を、レイアウト用の CSS の長さにする */
export function mm(size: number): string {
  return `${Number((size * LAYOUT_SCALE).toFixed(3))}mm`;
}

/** 仕上がりの文字の大きさ（pt）を、レイアウト用の CSS の長さにする */
export function pt(size: number): string {
  return `${Number((size * LAYOUT_SCALE).toFixed(3))}pt`;
}
