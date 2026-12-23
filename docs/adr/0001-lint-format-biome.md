# 0001. lint と整形に Biome を使う

- 状態：採用

## 背景

- モノレポ化にあたり、lint と整形の設定を全アプリで統一する必要があった
- それまでは、雛形の標準をそのまま使っていた
  - api：OxLint（`--type-aware`）と Prettier
  - web：OxLint だけ。整形のツールはなく、api とはセミコロンの有無が違っていた
- api では、`await` の付け忘れを見つける `no-floating-promises` を error にしていた。NestJS の非同期処理で重要なルール

## 決めたこと

Biome（v2）に統一し、OxLint と Prettier を外す。

- ルートの `biome.json` に共通の設定を書き、アプリごとの違いは各アプリの `biome.json`（`"extends": "//"`）で上書きする
- 整形は、スペース2つ・シングルクォート・セミコロンあり・末尾カンマありにする（api の Prettier の設定に合わせた）
- バージョンは `-E` で固定する。Biome はバージョンが上がると整形の結果が変わることがあるため

## 比べた案

| 案 | 良い点 | 採らなかった理由 |
|---|---|---|
| OxLint + Prettier（ルートの Prettier） | NestJS・Vite の雛形の標準。型を使う lint が TypeScript 本体を使うので正確 | ツールが2つになり、設定も2つになる |
| OxLint + oxfmt | Oxc でそろえられる。oxfmt は Prettier と同じ結果を目指している | Prettier より新しく、情報が少ない |
| **Biome** | 1つのツール・1つの設定で、lint と整形を全アプリまとめて扱える。v2 でモノレポと型を使う lint に対応した | （採用） |

## 結果

**良くなること**

- ルートで `pnpm check` を1回実行すれば、全アプリの lint・整形・import の並び順を確かめられる
- lint と整形のルールがぶつからない

**手放したもの・注意すること**

- 型を使う lint の精度：Biome の `noFloatingPromises` は、Biome 自身の型推論を使う。まだ nursery（試験的）のルールで、OxLint ほど正確ではない
- `noFloatingPromises` は、ルートの `biome.json` に書かないと動かない。アプリ側の設定や `overrides` に書くと、エラーも出ずに無効になる（2.5.15 で確認）
- `useImportType`（推奨ルール）は NestJS の DI を壊すため、`apps/api/biome.json` で無効にしている
- 雛形の標準から外れるため、NestJS や Vite の公式ドキュメントの lint の説明は、そのままでは使えない
