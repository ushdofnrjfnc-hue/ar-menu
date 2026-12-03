// Слой логики. Обработка жестов: вращение одним пальцем, масштаб двумя.

export class Gestures {
  constructor(element, handlers) {
    this.element = element;
    this.onRotate = handlers.onRotate;
    this.onScale = handlers.onScale;
    this.lastX = null;
    this.lastDistance = null;
    this.mouseDown = false;

    element.addEventListener('touchstart', e => this.touchStart(e), { passive: true });
    element.addEventListener('touchmove', e => this.touchMove(e), { passive: true });
    element.addEventListener('touchend', () => this.reset(), { passive: true });

    element.addEventListener('mousedown', e => {
      this.mouseDown = true;
      this.lastX = e.clientX;
    });
    window.addEventListener('mouseup', () => { this.mouseDown = false; });
    window.addEventListener('mousemove', e => {
      if (!this.mouseDown) return;
      this.onRotate(e.clientX - this.lastX);
      this.lastX = e.clientX;
    });
    element.addEventListener('wheel', e => {
      this.onScale(e.deltaY < 0 ? 1.06 : 0.94);
    }, { passive: true });
  }

  reset() {
    this.lastX = null;
    this.lastDistance = null;
  }

  touchStart(event) {
    if (event.touches.length === 1) {
      this.lastX = event.touches[0].clientX;
      this.lastDistance = null;
    } else if (event.touches.length === 2) {
      this.lastDistance = this.distance(event.touches);
    }
  }

  touchMove(event) {
    if (event.touches.length === 1 && this.lastX !== null) {
      const x = event.touches[0].clientX;
      this.onRotate(x - this.lastX);
      this.lastX = x;
    } else if (event.touches.length === 2) {
      const current = this.distance(event.touches);
      if (this.lastDistance && this.lastDistance > 1) {
        this.onScale(current / this.lastDistance);
      }
      this.lastDistance = current;
    }
  }

  distance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }
}