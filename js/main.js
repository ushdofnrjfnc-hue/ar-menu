// Точка входа. Связывание AR-слоя, логики и интерфейса.

import { UI } from './ui.js';
import { Cart } from './cart.js';
import { ARMenuScene } from './ar.js';
import { Gestures } from './gestures.js';

const ui = new UI();
const cart = new Cart();

cart.subscribe(state => ui.updateCart(state));
ui.updateCart(cart.state);

let arScene = null;

ui.onAdd(() => {
  if (!arScene || !arScene.activeDish) {
    ui.setHint('Сначала наведите камеру на блюдо');
    return;
  }
  cart.add(arScene.activeDish);
  ui.setHint('Добавлено в корзину');
  ui.hideHint(1200);
});

ui.onClear(() => {
  cart.clear();
  ui.setHint('Корзина очищена');
  ui.hideHint(1200);
});

ui.onStart(async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    ui.showError('Браузер не поддерживает доступ к камере.');
    return;
  }
  if (location.protocol !== 'https:' && location.hostname !== 'localhost'
      && location.hostname !== '127.0.0.1') {
    ui.showError('Страница открыта без защищенного соединения https.');
    return;
  }

  ui.hideStart();
  ui.setHint('Запуск камеры...');

  try {
    arScene = new ARMenuScene(document.getElementById('ar-container'), {
      onFound: dish => {
        ui.showDish(dish);
        ui.setHint('Блюдо распознано: ' + dish.name);
        ui.hideHint(1500);
      },
      onLost: () => {
        ui.hideDish();
        ui.setHint('Маркер потерян. Наведите камеру на фото блюда');
      },
      onFps: value => ui.setFps(value)
    });

    await arScene.start();
    ui.setHint('Наведите камеру на фото блюда в меню');

    new Gestures(document.getElementById('ar-container'), {
      onRotate: delta => arScene.rotate(delta),
      onScale: factor => arScene.scaleBy(factor)
    });
  } catch (error) {
    console.error(error);
    ui.showError('Не удалось получить доступ к камере. ' +
      'Проверьте разрешение в настройках браузера.');
  }
});