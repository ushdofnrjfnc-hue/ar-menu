// Слой логики. Корзина заказа с сохранением в localStorage.

import { findById } from './data.js';

export class Cart {
  constructor(storageKey = 'ar-menu-cart') {
    this.storageKey = storageKey;
    this.items = new Map();
    this.listeners = [];
    this.load();
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  get state() {
    let count = 0;
    let total = 0;
    for (const item of this.items.values()) {
      count += item.qty;
      total += item.qty * item.dish.price;
    }
    return { count, total };
  }

  add(dish) {
    if (!dish) return;
    const current = this.items.get(dish.id);
    if (current) current.qty += 1;
    else this.items.set(dish.id, { dish, qty: 1 });
    this.commit();
  }

  remove(dish) {
    if (!dish) return;
    const current = this.items.get(dish.id);
    if (!current) return;
    current.qty -= 1;
    if (current.qty <= 0) this.items.delete(dish.id);
    this.commit();
  }

  clear() {
    this.items.clear();
    this.commit();
  }

  commit() {
    this.save();
    const snapshot = this.state;
    this.listeners.forEach(listener => listener(snapshot));
  }

  save() {
    const data = [...this.items.values()].map(i => ({ id: i.dish.id, qty: i.qty }));
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (error) {
      console.warn('Не удалось сохранить корзину', error);
    }
  }

  load() {
    try {
      const raw = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
      raw.forEach(record => {
        const dish = findById(record.id);
        if (dish && record.qty > 0) this.items.set(dish.id, { dish, qty: record.qty });
      });
    } catch (error) {
      this.items.clear();
    }
  }
}