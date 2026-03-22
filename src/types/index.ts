export interface Dish {
  id: string;
  name: string;
  cuisine: Cuisine;
  season: Season[];
  category: DishCategory;
  cost: number;
  price: number;
}

export type Cuisine =
  | "川菜"
  | "粤菜"
  | "鲁菜"
  | "苏菜"
  | "浙菜"
  | "闽菜"
  | "湘菜"
  | "徽菜";
export type Season = "春季" | "夏季" | "秋季" | "冬季";
export type DishCategory = "冷菜" | "热菜";

export interface MenuParams {
  totalPrice: number;
  season: Season;
  coldDishCount: number;
  hotDishCount: number;
}

export interface MenuItem {
  dish: Dish;
  used: boolean;
}

export interface MenuResult {
  items: MenuItem[];
  totalCost: number;
  totalPrice: number;
  grossMargin: number;
}
