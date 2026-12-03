// Слой представления. Управление HTML-интерфейсом.

export class UI {
  constructor() {
    this.startScreen = document.getElementById('start-screen');
    this.errorScreen = document.getElementById('error-screen');
    this.errorText = document.getElementById('error-text');
    this.startButton = document.getElementById('start-btn');
    this.card = document.getElementById('card');
    this.name = document.getElementById('dish-name');
    this.price = document.getElementById('dish-price');
    this.desc = document.getElementById('dish-desc');
    this.meta = document.getElementById('dish-meta');
    this.hint = document.getElementById('hint');
    this.cartText = document.getElementById('cart-text');
    this.addButton = document.getElementById('add-btn');
    this.clearButton = document.getElementById('cart-clear');
    this.fps = document.getElementById('fps');
    this.hintTimer = null;

    if (location.search.includes('debug')) {
      this.fps.classList.remove('hidden');
    }
  }

  onStart(handler) { this.startButton.addEventListener('click', handler); }
  onAdd(handler) { this.addButton.addEventListener('click', handler); }
  onClear(handler) { this.clearButton.addEventListener('click', handler); }

  hideStart() { this.startScreen.classList.add('hidden'); }

  showError(message) {
    this.errorText.textContent = message;
    this.errorScreen.classList.remove('hidden');
    this.startScreen.classList.add('hidden');
  }

  showDish(dish) {
    if (!dish) return;
    this.name.textContent = dish.name;
    this.price.textContent = dish.price + ' руб.';
    this.desc.textContent = dish.description;
    this.meta.textContent = dish.weight + ' г • ' + dish.kcal + ' ккал';
    this.card.classList.remove('hidden');
  }

  hideDish() { this.card.classList.add('hidden'); }

  setHint(message) {
    clearTimeout(this.hintTimer);
    this.hint.textContent = message;
    this.hint.classList.remove('hidden');
  }

  hideHint(delay = 0) {
    clearTimeout(this.hintTimer);
    this.hintTimer = setTimeout(() => this.hint.classList.add('hidden'), delay);
  }

  updateCart(state) {
    this.cartText.textContent =
      'Корзина: ' + state.count + ' поз. • ' + state.total + ' руб.';
  }

  setFps(value) {
    if (!this.fps.classList.contains('hidden')) {
      this.fps.textContent = 'FPS: ' + value;
    }
  }
}