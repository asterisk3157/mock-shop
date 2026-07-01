/**
 * 共通レンダリング処理。
 * 各ページは <body data-page="..."> を持ち、init() が振り分ける。
 *   home    -> 商品一覧グリッド
 *   product -> 商品詳細（?id=xxx）
 *   cart    -> カート明細
 * 依存: data.js（PRODUCTS / findProduct）, cart.js（Cart）
 */
(function () {
  const yen = (n) => "¥" + n.toLocaleString("ja-JP");

  /** 外部画像に依存しないインラインSVGプレースホルダ */
  function placeholderImage(p) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="${p.color}"/>
      <text x="50%" y="50%" font-size="140" text-anchor="middle" dominant-baseline="central">${p.emoji}</text>
    </svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function productCard(p) {
    return `
      <a class="card" href="product.html?id=${p.id}">
        <div class="card__thumb"><img loading="lazy" src="${placeholderImage(p)}" alt="${p.name}"></div>
        <div class="card__body">
          <span class="card__cat">${p.category}</span>
          <h3 class="card__name">${p.name}</h3>
          <span class="card__price">${yen(p.price)}</span>
        </div>
      </a>`;
  }

  function renderHome() {
    const grid = document.getElementById("product-grid");
    if (grid) grid.innerHTML = window.PRODUCTS.map(productCard).join("");
  }

  function renderProduct() {
    const id = new URLSearchParams(location.search).get("id");
    const p = window.findProduct(id);
    const root = document.getElementById("product-detail");
    if (!root) return;
    if (!p) {
      root.innerHTML = `<p class="empty">商品が見つかりませんでした。<a href="index.html">一覧へ戻る</a></p>`;
      return;
    }
    document.title = `${p.name} | MOCK SHOP`;
    root.innerHTML = `
      <div class="detail__media"><img src="${placeholderImage(p)}" alt="${p.name}"></div>
      <div class="detail__info">
        <span class="card__cat">${p.category}</span>
        <h1>${p.name}</h1>
        <p class="detail__price">${yen(p.price)}<span class="tax">（税抜）</span></p>
        <p class="detail__desc">${p.desc}</p>
        <button class="btn btn--primary" id="add-to-cart">カートに入れる</button>
        <a class="btn btn--ghost" href="index.html">← 買い物を続ける</a>
      </div>`;
    document.getElementById("add-to-cart").addEventListener("click", () => {
      window.Cart.add(p.id, 1);
      toast(`${p.name} をカートに追加しました`);
    });
  }

  function renderCart() {
    const root = document.getElementById("cart-body");
    if (!root) return;
    const cart = window.Cart.all();
    const ids = Object.keys(cart);
    if (ids.length === 0) {
      root.innerHTML = `<p class="empty">カートは空です。<a href="index.html">お買い物を始める</a></p>`;
      return;
    }
    const rows = ids
      .map((id) => {
        const p = window.findProduct(id);
        if (!p) return "";
        const qty = cart[id];
        return `
        <div class="cart-row" data-id="${p.id}">
          <img src="${placeholderImage(p)}" alt="${p.name}">
          <div class="cart-row__name"><a href="product.html?id=${p.id}">${p.name}</a><small>${p.category}</small></div>
          <div class="cart-row__qty">
            <button class="step" data-act="dec">−</button>
            <span>${qty}</span>
            <button class="step" data-act="inc">＋</button>
          </div>
          <div class="cart-row__price">${yen(p.price * qty)}</div>
          <button class="cart-row__remove" data-act="remove" aria-label="削除">✕</button>
        </div>`;
      })
      .join("");
    root.innerHTML = `
      <div class="cart-list">${rows}</div>
      <aside class="cart-summary">
        <div class="cart-summary__line"><span>小計</span><strong>${yen(window.Cart.subtotal())}</strong></div>
        <p class="cart-summary__note">送料は購入手続きで計算されます</p>
        <button class="btn btn--primary" id="checkout">購入手続きへ</button>
        <button class="btn btn--ghost" id="clear-cart">カートを空にする</button>
      </aside>`;

    root.querySelectorAll(".cart-row").forEach((row) => {
      const id = row.dataset.id;
      row.addEventListener("click", (e) => {
        const act = e.target.dataset.act;
        if (!act) return;
        const current = window.Cart.all()[id] || 0;
        if (act === "inc") window.Cart.setQty(id, current + 1);
        if (act === "dec") window.Cart.setQty(id, current - 1);
        if (act === "remove") window.Cart.remove(id);
        renderCart();
      });
    });
    document.getElementById("checkout").addEventListener("click", () =>
      toast("これはモックです。決済は実装されていません。")
    );
    document.getElementById("clear-cart").addEventListener("click", () => {
      window.Cart.clear();
      renderCart();
    });
  }

  /** カート内点数バッジを全ページで同期 */
  function syncBadge() {
    const badge = document.getElementById("cart-badge");
    if (!badge) return;
    const n = window.Cart.count();
    badge.textContent = n;
    badge.hidden = n === 0;
  }

  let toastTimer;
  function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
  }

  function init() {
    syncBadge();
    window.addEventListener("cart:change", syncBadge);
    const page = document.body.dataset.page;
    if (page === "home") renderHome();
    if (page === "product") renderProduct();
    if (page === "cart") renderCart();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
