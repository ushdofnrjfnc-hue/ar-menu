// Слой данных. Каталог блюд и параметры маркеров.

export const MARKER_WIDTH_M = 0.10;

export const DISHES = [
  {
    id: 'dish_01',
    targetIndex: 0,
    marker: 'burger',
    model: 'burger',
    name: 'Бургер Классический',
    description: 'Говяжья котлета, чеддер, салат романо, фирменный соус, булочка бриошь',
    weight: 320,
    kcal: 640,
    price: 450,
    diameter: 0.26
  },
  {
    id: 'dish_02',
    targetIndex: 1,
    marker: 'pasta',
    model: 'pasta',
    name: 'Паста Карбонара',
    description: 'Спагетти, бекон, пармезан, сливочный соус, черный перец',
    weight: 280,
    kcal: 580,
    price: 520,
    diameter: 0.24
  },
  {
    id: 'dish_03',
    targetIndex: 2,
    marker: 'salad',
    model: 'salad',
    name: 'Салат Цезарь',
    description: 'Куриное филе, романо, пармезан, гренки, соус цезарь',
    weight: 220,
    kcal: 310,
    price: 390,
    diameter: 0.22
  }
];

export function findByTargetIndex(index) {
  return DISHES.find(d => d.targetIndex === index) || null;
}

export function findById(id) {
  return DISHES.find(d => d.id === id) || null;
}

// Коэффициент масштаба модели: k = диаметр блюда / ширина маркера
export function scaleFactor(dish) {
  return dish.diameter / MARKER_WIDTH_M;
}