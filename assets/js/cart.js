/* ============================================
   RT FOODLAND — CART / WISHLIST / ORDERS
   ============================================ */

const Cart = {
  get() { return RT.get("rt_cart", []); },
  save(items) { RT.set("rt_cart", items); this.updateBadge(); },

  add(foodId, qty = 1) {
    const food = FOODS.find(f => f.id === foodId);
    if (!food) return;
    const items = this.get();
    const existing = items.find(i => i.id === foodId);
    if (existing) existing.qty += qty;
    else items.push({ id: foodId, qty });
    this.save(items);
    RT.toast(`${food.name} added to cart`, "success");
  },

  updateQty(foodId, qty) {
    let items = this.get();
    if (qty <= 0) {
      items = items.filter(i => i.id !== foodId);
    } else {
      const it = items.find(i => i.id === foodId);
      if (it) it.qty = qty;
    }
    this.save(items);
  },

  remove(foodId) {
    const items = this.get().filter(i => i.id !== foodId);
    this.save(items);
    RT.toast("Item removed from cart", "info");
  },

  clear() { this.save([]); },

  count() { return this.get().reduce((s, i) => s + i.qty, 0); },

  detailedItems() {
    return this.get().map(i => {
      const food = FOODS.find(f => f.id === i.id);
      return food ? { ...food, qty: i.qty } : null;
    }).filter(Boolean);
  },

  subtotal() {
    return this.detailedItems().reduce((s, i) => s + i.price * i.qty, 0);
  },

  totals(couponCode) {
    const subtotal = this.subtotal();
    let discount = 0;
    const coupon = OFFERS.find(o => o.code === couponCode);
    if (coupon && subtotal >= coupon.min) {
      discount = Math.round(subtotal * 0.15);
    }
    const gst = Math.round((subtotal - discount) * 0.05);
    const platformFee = subtotal > 0 ? 6 : 0;
    const deliveryFee = subtotal > 0 && subtotal < 299 ? 40 : 0;
    const packingFee = subtotal > 0 ? 12 : 0;
    const grandTotal = subtotal - discount + gst + platformFee + deliveryFee + packingFee;
    return { subtotal, discount, gst, platformFee, deliveryFee, packingFee, grandTotal };
  },

  updateBadge() {
    document.querySelectorAll(".cart-badge").forEach(b => {
      const c = this.count();
      b.textContent = c;
      b.style.display = c > 0 ? "flex" : "none";
    });
  }
};

const Wishlist = {
  get() { return RT.get("rt_wishlist", []); },
  save(ids) { RT.set("rt_wishlist", ids); this.updateBadge(); },
  toggle(foodId) {
    let ids = this.get();
    if (ids.includes(foodId)) {
      ids = ids.filter(i => i !== foodId);
      RT.toast("Removed from wishlist", "info");
    } else {
      ids.push(foodId);
      RT.toast("Added to wishlist", "success");
    }
    this.save(ids);
    return ids.includes(foodId);
  },
  has(foodId) { return this.get().includes(foodId); },
  updateBadge() {
    document.querySelectorAll(".wishlist-badge").forEach(b => {
      const c = this.get().length;
      b.textContent = c;
      b.style.display = c > 0 ? "flex" : "none";
    });
  }
};

const Orders = {
  get() { return RT.get("rt_orders", []); },
  save(orders) { RT.set("rt_orders", orders); },

  create(address, paymentMethod) {
    const items = Cart.detailedItems();
    const totals = Cart.totals(RT.get("rt_applied_coupon", null));
    const order = {
      id: "RTF" + Math.floor(100000 + Math.random() * 899999),
      date: new Date().toISOString(),
      items,
      address,
      paymentMethod,
      totals,
      status: "placed",
      eta: "35-40 min"
    };
    const orders = this.get();
    orders.unshift(order);
    this.save(orders);
    RT.set("rt_last_order", order);
    Cart.clear();
    RT.set("rt_applied_coupon", null);
    return order;
  },

  getLast() { return RT.get("rt_last_order", null); },
  findById(id) { return this.get().find(o => o.id === id); }
};

document.addEventListener("DOMContentLoaded", () => {
  Cart.updateBadge();
  Wishlist.updateBadge();
});
