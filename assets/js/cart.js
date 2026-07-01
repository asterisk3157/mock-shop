/**
 * カート状態管理。localStorage に永続化する薄いモジュール。
 * 形式: { [productId]: quantity }
 * 変更時は window で "cart:change" イベントを発火し、UI（バッジ等）が購読する。
 */
(function () {
  const KEY = "mockshop.cart";

  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch {
      return {};
    }
  }

  function write(cart) {
    localStorage.setItem(KEY, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent("cart:change", { detail: cart }));
  }

  window.Cart = {
    all: read,

    /** 合計点数（バッジ表示用） */
    count() {
      return Object.values(read()).reduce((a, n) => a + n, 0);
    },

    /** 合計金額（税抜） */
    subtotal() {
      const cart = read();
      return Object.entries(cart).reduce((sum, [id, qty]) => {
        const p = window.findProduct(id);
        return sum + (p ? p.price * qty : 0);
      }, 0);
    },

    add(id, qty = 1) {
      const cart = read();
      cart[id] = (cart[id] || 0) + qty;
      write(cart);
    },

    /** 数量を絶対値で設定。0 以下なら削除 */
    setQty(id, qty) {
      const cart = read();
      if (qty <= 0) delete cart[id];
      else cart[id] = qty;
      write(cart);
    },

    remove(id) {
      const cart = read();
      delete cart[id];
      write(cart);
    },

    clear() {
      write({});
    },
  };
})();
