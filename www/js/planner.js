export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const SLOTS = [
  'Morning Breakfast',
  'Snack',
  'Lunch',
  'Evening Snack',
  'Dinner',
  'Bed Time',
];

export const TEMPLATES = {
  Baby: {
    'Morning Breakfast': 'Oat cereal + mashed banana',
    Snack: 'Avocado puree',
    Lunch: 'Sweet potato + lentil mash',
    'Evening Snack': 'Steamed pear puree',
    Dinner: 'Rice cereal + carrot mash',
    'Bed Time': 'Warm milk feed',
  },
  Toddler: {
    'Morning Breakfast': 'Mini pancakes + berries',
    Snack: 'Apple slices + yogurt',
    Lunch: 'Soft pasta + peas',
    'Evening Snack': 'Cheese cubes + crackers',
    Dinner: 'Mild khichdi + ghee',
    'Bed Time': 'Story + milk cup',
  },
  Teenager: {
    'Morning Breakfast': 'Eggs, toast + smoothie',
    Snack: 'Trail mix + banana',
    Lunch: 'Grain bowl + protein',
    'Evening Snack': 'Hummus + pita chips',
    Dinner: 'Baked salmon/tofu + veggies',
    'Bed Time': 'Herbal tea + wind-down',
  },
  Home: {
    'Morning Breakfast': 'Poha / overnight oats',
    Snack: 'Seasonal fruit bowl',
    Lunch: 'Soup + sandwiches',
    'Evening Snack': 'Roasted makhana / nuts',
    Dinner: 'Dal, roti + sabzi',
    'Bed Time': 'Lights out + prep next day',
  },
};

export function createEmptyGrid() {
  const grid = {};
  for (const day of DAYS) {
    grid[day] = {};
    for (const slot of SLOTS) {
      grid[day][slot] = '';
    }
  }
  return grid;
}

export function buildGridFromTemplate(templateName) {
  const preset = TEMPLATES[templateName];
  if (!preset) {
    throw new Error(`Unknown template: ${templateName}`);
  }
  const grid = {};
  for (const day of DAYS) {
    grid[day] = { ...preset };
  }
  return grid;
}

export function assignMeal(grid, day, slot, item) {
  if (!DAYS.includes(day)) throw new Error(`Invalid day: ${day}`);
  if (!SLOTS.includes(slot)) throw new Error(`Invalid slot: ${slot}`);
  const trimmed = String(item).trim();
  return {
    ...grid,
    [day]: {
      ...grid[day],
      [slot]: trimmed,
    },
  };
}

export function exportGridToCSV(grid) {
  const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const header = ['Time Slot', ...DAYS].map(escapeCell).join(',');
  const rows = SLOTS.map((slot) =>
    [slot, ...DAYS.map((day) => grid[day]?.[slot] ?? '')]
      .map(escapeCell)
      .join(',')
  );
  return [header, ...rows].join('\n');
}
