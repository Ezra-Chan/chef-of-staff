import { Dish } from "../types";

const STORAGE_KEY = "chef_of_staff_dishes";

export function getDishes(): Dish[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  return [];
}

export function saveDishes(dishes: Dish[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dishes));
}

export function addDish(dish: Dish): void {
  const dishes = getDishes();
  dishes.push(dish);
  saveDishes(dishes);
}

export function updateDish(updatedDish: Dish): void {
  const dishes = getDishes();
  const index = dishes.findIndex(d => d.id === updatedDish.id);
  if (index !== -1) {
    dishes[index] = updatedDish;
    saveDishes(dishes);
  }
}

export function deleteDish(id: string): void {
  const dishes = getDishes();
  saveDishes(dishes.filter(d => d.id !== id));
}
