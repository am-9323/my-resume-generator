# 0002. バックエンドに NestJS を使う

- 状態：採用

## 背景

- 開発経験を積むことを目的に、フロントエンドとバックエンドを分離する構成にした。フロントエンドは DB に直接アクセスせず、すべて API を経由する
- バックエンドの言語は TypeScript にした
  - フロントエンドが React + Vite（TypeScript）なので、バックエンドも TypeScript にそろえれば、モノレポにしやすいと考えた
  - 言語がそろうと、`packages/shared` に置く zod スキーマや型を、web と api の両方から使える
- そのため、TypeScript で書く API サーバーのフレームワークが必要になった

## 決めたこと

NestJS を使い、Controller / Service / Repository のレイヤー構成にする。

## 比べた案

| 案 | 良い点 | 採らなかった理由 |
|---|---|---|
| Hono | 軽量で、Cloudflare Workers など Node.js 以外でも動く（一般的な特徴） | DI やレイヤー構成を学ぶという目的に合わない |
| **NestJS** | DI・Module・Guard などの仕組みがそろっていて、レイヤー構成を学べる | （採用） |

## 結果

**良くなること**

- 入力チェック・API 仕様・認証を、NestJS の仕組みに沿って作れる（nestjs-zod の DTO、@nestjs/swagger、Guard での JWT 検証）
- Prisma は、NestJS 公式ドキュメントの手順に沿って PrismaService として組み込める

**手放したもの・注意すること**

- 起動が重めになる。Cloud Run が停止状態から起動するとき、数秒待たされる（Chromium の起動と合わせて）
- 記録なし：Hono 以外に比べた案があったか
