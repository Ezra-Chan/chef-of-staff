import { Season } from "../types";

export function getCurrentSeason(): Season {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return "春季";
  if (month >= 6 && month <= 8) return "夏季";
  if (month >= 9 && month <= 11) return "秋季";
  return "冬季";
}

export function getSeasonOptions(): Season[] {
  return ["春季", "夏季", "秋季", "冬季"];
}
