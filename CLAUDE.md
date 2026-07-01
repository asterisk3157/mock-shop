# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## デプロイ / Git 運用ポリシー

- **本番**: `main` への push で Cloudflare Pages に自動デプロイされる。公開URLは README.md 参照。
- **push 前に必ず** `git status` と `git log -1 --oneline` を出力してユーザーに見せ、ブランチが `main` か確認する。`main` 以外からの push はユーザー確認を取るまで行わない。
- **push / PR / デプロイはユーザーの明示許可があるまで実行しない**。ローカル commit は可。
- `--force` / `--force-with-lease` / `--all` / `origin` 以外への push は明示指示がない限り禁止。
- commit author email は noreply 形式（`108621018+asterisk3157@users.noreply.github.com`）。
- 作業ディレクトリは本リポジトリ内のみ。`cd` で外に出ない、新しい remote を追加しない。

## 概要

ECサイトのモックアップ。**ビルドツール・依存パッケージ・バックエンドを一切持たない**静的サイト（HTML + CSS + バニラ JS）。npm も bundler も使わず、外部 CDN にもアクセスしない（オフラインで完結する設計）。

## 動かす / 確認する

```bash
python3 -m http.server 8000
```

ブラウザで http://localhost:8000/ を開く。`file://` で直接開いても動くが、`URLSearchParams` を使う `product.html` は静的サーバ経由が確実。テストランナー・lint・ビルドコマンドは存在しない。

## アーキテクチャ

3枚の HTML が同一の JS 3ファイルを読み込む「共有スクリプト + ページ振り分け」構造。各 HTML は `<body data-page="home|product|cart">` を持ち、`main.js` の `init()` がこの属性を見て描画関数を選ぶ。ページ固有の JS ファイルは作らず、`data-page` を増やして `main.js` に分岐を足すのが既定の拡張方法。

読み込み順は全ページで固定（依存の下流ほど後）:

```
data.js  →  cart.js  →  main.js
```

- **`assets/js/data.js`** — 商品マスタ。`window.PRODUCTS`（配列）と `window.findProduct(id)`。本番で API/DB に差し替える差込口。商品を増減するならここだけ触る。
- **`assets/js/cart.js`** — `window.Cart` 名前空間。状態は `localStorage["mockshop.cart"]` に `{ productId: quantity }` 形式で保存。**状態を書き換えるたびに `window` へ `cart:change` イベントを発火**し、UI（ヘッダーのバッジ等）がそれを購読して同期する。カート状態は必ず `Cart` API 経由で読み書きし、`localStorage` を直接触らない。
- **`assets/js/main.js`** — 全レンダリングとイベント配線。金額は `yen()`、商品画像は `placeholderImage()` が**インライン SVG（data URI）を動的生成**するため画像ファイルは存在しない。色と絵文字は `data.js` の各商品の `color` / `emoji` から取る。

### グローバル結合に注意

モジュールシステムを使わず、すべて IIFE + `window` 直付けで連携している（`window.PRODUCTS` / `window.Cart` / `window.findProduct`）。ファイルを分割・リネームするときは HTML 側の `<script>` 読み込み順と、この `window` グローバル名を壊さないこと。

## スタイル

`assets/css/style.css` 単一ファイル。冒頭の `:root` に配色・角丸・影・最大幅を CSS 変数（デザイントークン）として集約しているので、テーマ変更はまずここを見る。レイアウトは CSS Grid、レスポンシブは末尾の `@media (max-width: 720px)` に集約。
