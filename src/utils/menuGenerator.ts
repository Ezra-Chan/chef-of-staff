import { Dish, MenuParams, MenuItem, MenuResult } from "../types";

export function generateMenu(dishes: Dish[], params: MenuParams): MenuResult {
  const { totalPrice, season, coldDishCount, hotDishCount } = params;

  const seasonalDishes = dishes.filter(d => d.season.includes(season));
  const coldDishes = seasonalDishes.filter(d => d.category === "冷菜");
  const hotDishes = seasonalDishes.filter(d => d.category === "热菜");

  const avgPricePerDish = totalPrice / (coldDishCount + hotDishCount);
  const selectedColdDishes = selectDishes(
    coldDishes,
    coldDishCount,
    avgPricePerDish,
  );
  const selectedHotDishes = selectDishes(
    hotDishes,
    hotDishCount,
    avgPricePerDish,
  );

  const items: MenuItem[] = [
    ...selectedColdDishes.map(dish => ({ dish, used: true })),
    ...selectedHotDishes.map(dish => ({ dish, used: true })),
  ];

  const totalCost = items.reduce((sum, item) => sum + item.dish.cost, 0);
  const totalPrice_ = items.reduce((sum, item) => sum + item.dish.price, 0);
  const grossMargin =
    totalPrice_ > 0 ? ((totalPrice_ - totalCost) / totalPrice_) * 100 : 0;

  return {
    items,
    totalCost,
    totalPrice: totalPrice_,
    grossMargin: Math.round(grossMargin * 10) / 10,
  };
}

function selectDishes(
  dishes: Dish[],
  count: number,
  targetPrice: number,
): Dish[] {
  if (dishes.length === 0) return [];
  if (dishes.length <= count) return dishes;

  const sorted = [...dishes].sort(
    (a, b) => Math.abs(a.price - targetPrice) - Math.abs(b.price - targetPrice),
  );

  const result: Dish[] = [];
  const usedCuisines = new Set<string>();

  for (const dish of sorted) {
    if (result.length >= count) break;
    if (!usedCuisines.has(dish.cuisine)) {
      result.push(dish);
      usedCuisines.add(dish.cuisine);
    }
  }

  for (const dish of sorted) {
    if (result.length >= count) break;
    if (!result.includes(dish)) result.push(dish);
  }

  return result;
}
