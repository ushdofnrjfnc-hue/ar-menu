// AR-слой. Инициализация MindAR, привязка моделей к маркерам, цикл рендеринга.

import { DISHES, scaleFactor } from './data.js';
import { createDishModel, createLights } from './models.js';
import { createSteam } from './effects.js';

const MINDAR = window.MINDAR.IMAGE;
const THREE = MINDAR.THREE;

const MIN_USER_SCALE = 0.5;
const MAX_USER_SCALE = 2.0;
const AUTO_ROTATION_SPEED = 0.35;

export class ARMenuScene {
  constructor(container, callbacks = {}) {
    this.container = container;
    this.onFound = callbacks.onFound || (() => {});
    this.onLost = callbacks.onLost || (() => {});
    this.onFps = callbacks.onFps || (() => {});
    this.entries = [];
    this.activeIndex = -1;
    this.autoRotate = true;
    this.clock = new THREE.Clock();
    this.frames = 0;
    this.fpsAccumulator = 0;
  }

  get activeDish() {
    const entry = this.entries[this.activeIndex];
    return entry ? entry.dish : null;
  }

  async start() {
    this.mindar = new MINDAR.MindARThree({
      container: this.container,
      imageTargetSrc: './targets.mind',
      uiLoading: 'no',
      uiScanning: 'no',
      uiError: 'no',
      filterMinCF: 0.0001,
      filterBeta: 0.01,
      warmupTolerance: 3,
      missTolerance: 8
    });

    const { renderer, scene, camera } = this.mindar;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;

    DISHES.forEach((dish, index) => this.buildTarget(dish, index));

    await this.mindar.start();
    this.clock.start();
    this.renderer.setAnimationLoop(() => this.tick());
  }

  buildTarget(dish, index) {
    const anchor = this.mindar.addAnchor(dish.targetIndex);

    // Опорная плоскость маркера лежит в XY, нормаль направлена по Z.
    // Поворот переводит вертикальную ось модели в нормаль маркера.
    const pivot = new THREE.Group();
    pivot.rotation.x = Math.PI / 2;
    pivot.visible = false;

    const model = createDishModel(dish.model);
    const baseScale = scaleFactor(dish);
    model.scale.setScalar(baseScale);

    const steam = createSteam();
    model.add(steam.object);

    pivot.add(model);
    anchor.group.add(pivot);
    anchor.group.add(createLights());

    const entry = { dish, anchor, pivot, model, steam, baseScale, userScale: 1 };
    this.entries.push(entry);

    anchor.onTargetFound = () => {
      pivot.visible = true;
      this.activeIndex = index;
      this.onFound(dish);
    };

    anchor.onTargetLost = () => {
      pivot.visible = false;
      if (this.activeIndex === index) {
        this.activeIndex = -1;
        this.onLost(dish);
      }
    };
  }

  tick() {
    const delta = Math.min(this.clock.getDelta(), 0.05);

    for (const entry of this.entries) {
      if (!entry.pivot.visible) continue;
      if (this.autoRotate) {
        entry.model.rotation.y += AUTO_ROTATION_SPEED * delta;
      }
      entry.steam.update(delta);
    }

    this.frames += 1;
    this.fpsAccumulator += delta;
    if (this.fpsAccumulator >= 0.5) {
      this.onFps(Math.round(this.frames / this.fpsAccumulator));
      this.frames = 0;
      this.fpsAccumulator = 0;
    }

    this.renderer.render(this.scene, this.camera);
  }

  rotate(pixelDelta) {
    const entry = this.entries[this.activeIndex];
    if (!entry) return;
    this.autoRotate = false;
    entry.model.rotation.y += pixelDelta * 0.01;
  }

  scaleBy(factor) {
    const entry = this.entries[this.activeIndex];
    if (!entry) return;
    entry.userScale = Math.min(MAX_USER_SCALE,
      Math.max(MIN_USER_SCALE, entry.userScale * factor));
    entry.model.scale.setScalar(entry.baseScale * entry.userScale);
  }

  resumeAutoRotation() {
    this.autoRotate = true;
  }
}