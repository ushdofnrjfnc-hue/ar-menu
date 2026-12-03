// Слой эффектов. Система частиц для имитации пара над блюдом.

const THREE = window.MINDAR.IMAGE.THREE;

function softTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255,255,255,0.85)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

export function createSteam(count = 45) {
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    resetParticle(positions, speeds, i, true);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const pointsMaterial = new THREE.PointsMaterial({
    size: 0.11,
    map: softTexture(),
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    sizeAttenuation: true
  });

  const object = new THREE.Points(geometry, pointsMaterial);
  object.position.y = 0.15;

  function update(delta) {
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += speeds[i] * delta;
      if (positions[i * 3 + 1] > 0.75) {
        resetParticle(positions, speeds, i, false);
      }
    }
    geometry.attributes.position.needsUpdate = true;
  }

  return { object, update };
}

function resetParticle(positions, speeds, i, randomHeight) {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.random() * 0.16;
  positions[i * 3] = Math.cos(angle) * radius;
  positions[i * 3 + 1] = randomHeight ? Math.random() * 0.7 : 0;
  positions[i * 3 + 2] = Math.sin(angle) * radius;
  speeds[i] = 0.12 + Math.random() * 0.14;
}