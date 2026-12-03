// Слой представления 3D. Построение моделей блюд из примитивов.

const THREE = window.MINDAR.IMAGE.THREE;

function material(color, roughness = 0.75) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.0 });
}

function cylinder(radius, height, y, color) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, height, 40),
    material(color)
  );
  mesh.position.y = y;
  return mesh;
}

function sphere(radius, y, color, flattenY = 1) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 32, 24),
    material(color)
  );
  mesh.position.y = y;
  mesh.scale.y = flattenY;
  return mesh;
}

function cube(size, height, y, color, x = 0, z = 0) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(size, height, size),
    material(color)
  );
  mesh.position.set(x, y, z);
  return mesh;
}

function plate() {
  const group = new THREE.Group();
  group.add(cylinder(0.50, 0.025, 0.012, 0xf2f2f2));
  group.add(cylinder(0.44, 0.012, 0.030, 0xffffff));
  return group;
}

function buildBurger() {
  const g = new THREE.Group();
  g.add(plate());
  g.add(cylinder(0.34, 0.070, 0.070, 0xd6a05a));
  g.add(cylinder(0.35, 0.060, 0.135, 0x5f3c28));
  g.add(cube(0.62, 0.018, 0.175, 0xf0c33c));
  g.add(cylinder(0.37, 0.028, 0.198, 0x5fa546));
  g.add(sphere(0.34, 0.250, 0xd6a05a, 0.55));
  return g;
}

function buildPasta() {
  const g = new THREE.Group();
  g.add(plate());
  g.add(sphere(0.33, 0.075, 0xf0dca0, 0.45));
  g.add(sphere(0.24, 0.120, 0xe8cf90, 0.40));
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    g.add(cube(0.09, 0.03, 0.150, 0xb04a3a,
      Math.cos(angle) * 0.18, Math.sin(angle) * 0.18));
  }
  g.add(sphere(0.07, 0.175, 0xfdf6e0, 0.5));
  return g;
}

function buildSalad() {
  const g = new THREE.Group();
  g.add(plate());
  g.add(sphere(0.34, 0.070, 0x5fa546, 0.45));
  g.add(sphere(0.26, 0.110, 0x74bd58, 0.45));
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2;
    g.add(cube(0.11, 0.05, 0.150, 0xe0c9a0,
      Math.cos(angle) * 0.16, Math.sin(angle) * 0.16));
  }
  g.add(sphere(0.06, 0.170, 0xc0392b, 0.9));
  g.add(cube(0.07, 0.04, 0.165, 0xf5e6c8, -0.14, 0.10));
  return g;
}

export function createDishModel(type) {
  if (type === 'pasta') return buildPasta();
  if (type === 'salad') return buildSalad();
  return buildBurger();
}

export function createLights() {
  const group = new THREE.Group();
  const hemi = new THREE.HemisphereLight(0xffffff, 0x555555, 1.15);
  const key = new THREE.DirectionalLight(0xffffff, 1.25);
  key.position.set(0.6, 1.6, 1.0);
  const fill = new THREE.DirectionalLight(0xffe6cc, 0.45);
  fill.position.set(-0.8, 0.8, -0.6);
  group.add(hemi, key, fill);
  return group;
}