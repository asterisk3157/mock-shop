# MOCK SHOP

ECサイトのモックアップ。ビルド不要の静的サイト（HTML + CSS + バニラ JavaScript）で、外部 CDN・ネットワークに依存せずオフラインで動作する。

🔗 **公開URL**: TBD（Cloudflare Pages デプロイ完了後に記入）

> これはデモ用モックアップです。決済・在庫・会員機能は実装されていません。

## 構成

| ページ | ファイル | 役割 |
|--------|----------|------|
| トップ / 商品一覧 | `index.html` | ヒーロー + 商品グリッド |
| 商品詳細 | `product.html?id=<商品ID>` | 単品表示 + カート追加 |
| カート | `cart.html` | 明細・数量変更・小計 |

## 動かす

ファイルを直接開くか、任意の静的サーバで配信する。

```bash
python3 -m http.server 8000
```

→ http://localhost:8000/

## 特徴

- 商品データは `assets/js/data.js` の静的配列（本番は API/DB を想定）
- カートは `localStorage`（キー `mockshop.cart`）に永続化
- 商品画像は SVG プレースホルダを動的生成（画像ファイル不要）
