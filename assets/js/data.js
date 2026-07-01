/**
 * 商品マスタ（モックデータ）
 * 本番では API / DB から取得する想定。ここでは静的配列で代替する。
 * price は税抜き円。画像は assets/js/main.js の placeholderImage() で SVG 生成する。
 */
window.PRODUCTS = [
  { id: "p01", name: "リネンシャツ",        price: 6800,  category: "アパレル",   color: "#d9c7a3", emoji: "👕", desc: "通気性の良い麻100%。春夏に映える定番の一枚。" },
  { id: "p02", name: "デニムパンツ",        price: 9800,  category: "アパレル",   color: "#5a6b8c", emoji: "👖", desc: "程よいストレッチで動きやすいスタンダードシルエット。" },
  { id: "p03", name: "レザースニーカー",    price: 12800, category: "シューズ",   color: "#e8e4dd", emoji: "👟", desc: "本革アッパーの上品な白スニーカー。合わせやすさ抜群。" },
  { id: "p04", name: "キャンバストート",    price: 4200,  category: "バッグ",     color: "#c9b79c", emoji: "👜", desc: "厚手キャンバスのA4対応トート。通勤にも普段使いにも。" },
  { id: "p05", name: "ステンレスボトル",    price: 3600,  category: "生活雑貨",   color: "#9fb3bf", emoji: "🍶", desc: "保温保冷12時間。500mlのマットカラーボトル。" },
  { id: "p06", name: "アロマキャンドル",    price: 2800,  category: "生活雑貨",   color: "#e6b8a2", emoji: "🕯️", desc: "天然大豆ワックス。心落ち着くウッド系の香り。" },
  { id: "p07", name: "ワイヤレスイヤホン",  price: 15800, category: "ガジェット", color: "#3f4a54", emoji: "🎧", desc: "ノイズキャンセリング搭載。最大30時間再生。" },
  { id: "p08", name: "セラミックマグ",      price: 2200,  category: "生活雑貨",   color: "#cdb4a0", emoji: "☕", desc: "手に馴染む波佐見焼のマグカップ。電子レンジ対応。" },
];

/** id から商品を引く */
window.findProduct = function (id) {
  return window.PRODUCTS.find((p) => p.id === id) || null;
};
