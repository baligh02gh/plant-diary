import { Plant } from "../types/plant";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export function needsWater(plant: Plant): boolean {
  return Date.now() - plant.lastWatered > plant.everyDays * DAY_IN_MS;
}