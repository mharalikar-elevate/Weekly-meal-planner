import { describe, it, expect } from 'vitest';
import {
  DAYS,
  SLOTS,
  createEmptyGrid,
  buildGridFromTemplate,
  assignMeal,
  exportGridToCSV,
} from '../www/js/planner.js';

describe('Weekly Meal Planner Logic', () => {
  it('creates a 7-day x 6-slot empty timetable', () => {
    const grid = createEmptyGrid();
    expect(Object.keys(grid)).toEqual(DAYS);
    for (const day of DAYS) {
      expect(Object.keys(grid[day])).toEqual(SLOTS);
      expect(grid[day]['Morning Breakfast']).toBe('');
    }
  });

  it('populates all days from Baby, Toddler, Teenager, and Home templates', () => {
    for (const name of ['Baby', 'Toddler', 'Teenager', 'Home']) {
      const grid = buildGridFromTemplate(name);
      expect(grid.Mon['Morning Breakfast']).toBeTruthy();
      expect(grid.Sun['Bed Time']).toBeTruthy();
    }
  });

  it('assigns and trims a meal without mutating the original grid', () => {
    const grid = createEmptyGrid();
    const updated = assignMeal(grid, 'Mon', 'Lunch', '  Sweet Potato Mash  ');
    expect(updated.Mon.Lunch).toBe('Sweet Potato Mash');
    expect(grid.Mon.Lunch).toBe('');
  });

  it('exports CSV with escaped quotes', () => {
    let grid = createEmptyGrid();
    grid = assignMeal(grid, 'Tue', 'Dinner', 'Mom\'s "Easy" Khichdi');
    const csv = exportGridToCSV(grid);
    expect(csv).toContain('"Mom\'s ""Easy"" Khichdi"');
  });
});
