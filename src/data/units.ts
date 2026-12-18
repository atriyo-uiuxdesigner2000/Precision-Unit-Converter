export type CategoryId =
  | 'length'
  | 'weight'
  | 'temperature'
  | 'area'
  | 'volume'
  | 'speed'
  | 'data'
  | 'time'
  | 'pressure-energy';

export type SubModeId = 'pressure' | 'energy';

export interface UnitDefinition {
  id: string;
  name: string;
  symbol: string;
  asciiSymbol: string;
  /** Factor to convert 1 unit into the category's SI base unit (ignored for temperature) */
  toBase: number;
  aliases: string[];
  popular?: boolean;
}

export interface CategoryDefinition {
  id: CategoryId;
  label: string;
  shortLabel: string;
  defaultFrom: string;
  defaultTo: string;
  defaultValue: string;
  units: UnitDefinition[];
  /** Optional sub-modes for Pressure / Energy so physically incompatible units never mix */
  subModes?: {
    id: SubModeId;
    label: string;
    defaultFrom: string;
    defaultTo: string;
    defaultValue: string;
    units: UnitDefinition[];
  }[];
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'length',
    label: 'Length',
    shortLabel: 'Length',
    defaultFrom: 'cm',
    defaultTo: 'ft',
    defaultValue: '175',
    units: [
      { id: 'mm', name: 'Millimeter', symbol: 'mm', asciiSymbol: 'mm', toBase: 0.001, aliases: ['millimetre', 'millimeters'], popular: true },
      { id: 'cm', name: 'Centimeter', symbol: 'cm', asciiSymbol: 'cm', toBase: 0.01, aliases: ['centimetre', 'centimeters'], popular: true },
      { id: 'm', name: 'Meter', symbol: 'm', asciiSymbol: 'm', toBase: 1, aliases: ['metre', 'meters'], popular: true },
      { id: 'km', name: 'Kilometer', symbol: 'km', asciiSymbol: 'km', toBase: 1000, aliases: ['kilometre', 'kilometers'], popular: true },
      { id: 'in', name: 'Inch', symbol: 'in', asciiSymbol: 'in', toBase: 0.0254, aliases: ['inches', 'inch'], popular: true },
      { id: 'ft', name: 'Foot', symbol: 'ft', asciiSymbol: 'ft', toBase: 0.3048, aliases: ['feet', 'foot'], popular: true },
      { id: 'yd', name: 'Yard', symbol: 'yd', asciiSymbol: 'yd', toBase: 0.9144, aliases: ['yards'], popular: true },
      { id: 'mi', name: 'Mile', symbol: 'mi', asciiSymbol: 'mi', toBase: 1609.344, aliases: ['miles'], popular: true },
      { id: 'nmi', name: 'Nautical Mile', symbol: 'nmi', asciiSymbol: 'nmi', toBase: 1852, aliases: ['nautical', 'nm'], popular: false },
      { id: 'um', name: 'Micrometer', symbol: 'μm', asciiSymbol: 'um', toBase: 1e-6, aliases: ['micron', 'um', 'micrometer'], popular: false },
    ],
  },
  {
    id: 'weight',
    label: 'Weight',
    shortLabel: 'Weight',
    defaultFrom: 'kg',
    defaultTo: 'lb',
    defaultValue: '70',
    units: [
      { id: 'mg', name: 'Milligram', symbol: 'mg', asciiSymbol: 'mg', toBase: 1e-6, aliases: ['milligrams'], popular: true },
      { id: 'g', name: 'Gram', symbol: 'g', asciiSymbol: 'g', toBase: 0.001, aliases: ['grams', 'gm'], popular: true },
      { id: 'kg', name: 'Kilogram', symbol: 'kg', asciiSymbol: 'kg', toBase: 1, aliases: ['kilograms', 'kilo', 'kilos'], popular: true },
      { id: 't', name: 'Metric Tonne', symbol: 't', asciiSymbol: 't', toBase: 1000, aliases: ['tonne', 'metric ton'], popular: true },
      { id: 'oz', name: 'Ounce', symbol: 'oz', asciiSymbol: 'oz', toBase: 0.028349523125, aliases: ['ounces'], popular: true },
      { id: 'lb', name: 'Pound', symbol: 'lb', asciiSymbol: 'lb', toBase: 0.45359237, aliases: ['pounds', 'lbs'], popular: true },
      { id: 'st', name: 'Stone', symbol: 'st', asciiSymbol: 'st', toBase: 6.35029318, aliases: ['stones'], popular: true },
      { id: 'ton_us', name: 'US Ton', symbol: 'ton', asciiSymbol: 'ton (US)', toBase: 907.18474, aliases: ['short ton', 'us ton'], popular: false },
    ],
  },
  {
    id: 'temperature',
    label: 'Temperature',
    shortLabel: 'Temp',
    defaultFrom: 'c',
    defaultTo: 'f',
    defaultValue: '25',
    units: [
      { id: 'c', name: 'Celsius', symbol: '°C', asciiSymbol: 'deg C', toBase: 1, aliases: ['centigrade', 'celsius', 'deg c'], popular: true },
      { id: 'f', name: 'Fahrenheit', symbol: '°F', asciiSymbol: 'deg F', toBase: 1, aliases: ['fahrenheit', 'deg f'], popular: true },
      { id: 'k', name: 'Kelvin', symbol: 'K', asciiSymbol: 'K', toBase: 1, aliases: ['kelvin'], popular: true },
    ],
  },
  {
    id: 'area',
    label: 'Area',
    shortLabel: 'Area',
    defaultFrom: 'sqft',
    defaultTo: 'sqm',
    defaultValue: '1000',
    units: [
      { id: 'sqmm', name: 'Square Millimeter', symbol: 'mm²', asciiSymbol: 'sq mm', toBase: 1e-6, aliases: ['sq mm', 'sqmm'], popular: false },
      { id: 'sqcm', name: 'Square Centimeter', symbol: 'cm²', asciiSymbol: 'sq cm', toBase: 1e-4, aliases: ['sq cm', 'sqcm'], popular: true },
      { id: 'sqm', name: 'Square Meter', symbol: 'sq m', asciiSymbol: 'sq m', toBase: 1, aliases: ['sqm', 'm2', 'm²', 'square metre'], popular: true },
      { id: 'sqkm', name: 'Square Kilometer', symbol: 'km²', asciiSymbol: 'sq km', toBase: 1e6, aliases: ['sq km', 'sqkm', 'km2'], popular: true },
      { id: 'sqin', name: 'Square Inch', symbol: 'sq in', asciiSymbol: 'sq in', toBase: 0.00064516, aliases: ['sqin', 'in2', 'in²'], popular: true },
      { id: 'sqft', name: 'Square Foot', symbol: 'sq ft', asciiSymbol: 'sq ft', toBase: 0.09290304, aliases: ['sqft', 'square feet', 'ft2', 'ft²'], popular: true },
      { id: 'sqyd', name: 'Square Yard / Gaj', symbol: 'sq yd', asciiSymbol: 'sq yd (Gaj)', toBase: 0.83612736, aliases: ['sqyd', 'gaj', 'guz', 'yard', 'yd2'], popular: true },
      { id: 'acre', name: 'Acre', symbol: 'acre', asciiSymbol: 'acre', toBase: 4046.8564224, aliases: ['acres', 'ac'], popular: true },
      { id: 'ha', name: 'Hectare', symbol: 'ha', asciiSymbol: 'ha', toBase: 10000, aliases: ['hectares'], popular: true },
      { id: 'sqmi', name: 'Square Mile', symbol: 'mi²', asciiSymbol: 'sq mi', toBase: 2589988.110336, aliases: ['sq mi', 'sqmi', 'mi2'], popular: false },
    ],
  },
  {
    id: 'volume',
    label: 'Volume & Cooking',
    shortLabel: 'Volume',
    defaultFrom: 'ml',
    defaultTo: 'cup',
    defaultValue: '250',
    units: [
      { id: 'ml', name: 'Milliliter', symbol: 'ml', asciiSymbol: 'ml', toBase: 0.001, aliases: ['millilitre', 'milliliters', 'cc'], popular: true },
      { id: 'L', name: 'Liter', symbol: 'L', asciiSymbol: 'L', toBase: 1, aliases: ['litre', 'liters'], popular: true },
      { id: 'm3', name: 'Cubic Meter', symbol: 'm³', asciiSymbol: 'm3', toBase: 1000, aliases: ['m3', 'cubic metre'], popular: false },
      { id: 'tsp', name: 'Teaspoon (US)', symbol: 'tsp', asciiSymbol: 'tsp', toBase: 0.00492892159375, aliases: ['teaspoon', 'teaspoons'], popular: true },
      { id: 'tbsp', name: 'Tablespoon (US)', symbol: 'tbsp', asciiSymbol: 'tbsp', toBase: 0.01478676478125, aliases: ['tablespoon', 'tablespoons'], popular: true },
      { id: 'fl_oz', name: 'Fluid Ounce (US)', symbol: 'fl oz', asciiSymbol: 'fl oz', toBase: 0.0295735295625, aliases: ['floz', 'fluid oz', 'oz'], popular: true },
      { id: 'cup', name: 'Cup (US)', symbol: 'cup', asciiSymbol: 'cup', toBase: 0.2365882365, aliases: ['cups', 'us cup'], popular: true },
      { id: 'pt', name: 'Pint (US)', symbol: 'pt', asciiSymbol: 'pt', toBase: 0.473176473, aliases: ['pint', 'pints'], popular: true },
      { id: 'qt', name: 'Quart (US)', symbol: 'qt', asciiSymbol: 'qt', toBase: 0.946352946, aliases: ['quart', 'quarts'], popular: true },
      { id: 'gal_us', name: 'Gallon (US)', symbol: 'gal (US)', asciiSymbol: 'gal (US)', toBase: 3.785411784, aliases: ['gallon', 'gallons', 'us gallon', 'gal'], popular: true },
      { id: 'gal_uk', name: 'Gallon (UK)', symbol: 'gal (UK)', asciiSymbol: 'gal (UK)', toBase: 4.54609, aliases: ['uk gallon', 'imperial gallon'], popular: true },
      { id: 'fl_oz_uk', name: 'Fluid Ounce (UK)', symbol: 'fl oz (UK)', asciiSymbol: 'fl oz (UK)', toBase: 0.0284130625, aliases: ['uk fl oz', 'imperial fl oz'], popular: false },
    ],
  },
  {
    id: 'speed',
    label: 'Speed',
    shortLabel: 'Speed',
    defaultFrom: 'km/h',
    defaultTo: 'mph',
    defaultValue: '100',
    units: [
      { id: 'm/s', name: 'Meters per Second', symbol: 'm/s', asciiSymbol: 'm/s', toBase: 1, aliases: ['mps', 'meters/sec'], popular: true },
      { id: 'km/h', name: 'Kilometers per Hour', symbol: 'km/h', asciiSymbol: 'km/h', toBase: 1 / 3.6, aliases: ['kmh', 'kph', 'km/hr'], popular: true },
      { id: 'mph', name: 'Miles per Hour', symbol: 'mph', asciiSymbol: 'mph', toBase: 0.44704, aliases: ['mi/h', 'miles/hr'], popular: true },
      { id: 'kn', name: 'Knot', symbol: 'kn', asciiSymbol: 'kn', toBase: 1852 / 3600, aliases: ['knots', 'kt'], popular: true },
      { id: 'ft/s', name: 'Feet per Second', symbol: 'ft/s', asciiSymbol: 'ft/s', toBase: 0.3048, aliases: ['fps'], popular: true },
      { id: 'mach', name: 'Mach (Sea Level)', symbol: 'Mach', asciiSymbol: 'Mach', toBase: 340.29, aliases: ['speed of sound'], popular: true },
    ],
  },
  {
    id: 'data',
    label: 'Data Storage',
    shortLabel: 'Data',
    defaultFrom: 'MB',
    defaultTo: 'GB',
    defaultValue: '1024',
    units: [
      { id: 'bit', name: 'Bit', symbol: 'bit', asciiSymbol: 'bit', toBase: 0.125, aliases: ['bits'], popular: true },
      { id: 'B', name: 'Byte', symbol: 'B', asciiSymbol: 'B', toBase: 1, aliases: ['byte', 'bytes'], popular: true },
      { id: 'KB', name: 'Kilobyte', symbol: 'KB', asciiSymbol: 'KB', toBase: 1024, aliases: ['kb', 'kib', 'kilobytes'], popular: true },
      { id: 'MB', name: 'Megabyte', symbol: 'MB', asciiSymbol: 'MB', toBase: 1048576, aliases: ['mb', 'mib', 'megabytes'], popular: true },
      { id: 'GB', name: 'Gigabyte', symbol: 'GB', asciiSymbol: 'GB', toBase: 1073741824, aliases: ['gb', 'gib', 'gigabytes'], popular: true },
      { id: 'TB', name: 'Terabyte', symbol: 'TB', asciiSymbol: 'TB', toBase: 1099511627776, aliases: ['tb', 'tib', 'terabytes'], popular: true },
      { id: 'PB', name: 'Petabyte', symbol: 'PB', asciiSymbol: 'PB', toBase: 1125899906842624, aliases: ['pb', 'pib', 'petabytes'], popular: false },
    ],
  },
  {
    id: 'time',
    label: 'Time',
    shortLabel: 'Time',
    defaultFrom: 'hr',
    defaultTo: 'min',
    defaultValue: '2.5',
    units: [
      { id: 'ms', name: 'Millisecond', symbol: 'ms', asciiSymbol: 'ms', toBase: 0.001, aliases: ['milliseconds'], popular: true },
      { id: 's', name: 'Second', symbol: 's', asciiSymbol: 's', toBase: 1, aliases: ['sec', 'seconds'], popular: true },
      { id: 'min', name: 'Minute', symbol: 'min', asciiSymbol: 'min', toBase: 60, aliases: ['mins', 'minutes'], popular: true },
      { id: 'hr', name: 'Hour', symbol: 'hr', asciiSymbol: 'hr', toBase: 3600, aliases: ['hours', 'h', 'hrs'], popular: true },
      { id: 'day', name: 'Day', symbol: 'day', asciiSymbol: 'day', toBase: 86400, aliases: ['days', 'd'], popular: true },
      { id: 'wk', name: 'Week', symbol: 'wk', asciiSymbol: 'wk', toBase: 604800, aliases: ['week', 'weeks'], popular: true },
      { id: 'mo', name: 'Month (Avg)', symbol: 'mo', asciiSymbol: 'mo', toBase: 2629800, aliases: ['month', 'months'], popular: true },
      { id: 'yr', name: 'Year (Avg)', symbol: 'yr', asciiSymbol: 'yr', toBase: 31557600, aliases: ['year', 'years'], popular: true },
    ],
  },
  {
    id: 'pressure-energy',
    label: 'Pressure / Energy',
    shortLabel: 'Pressure / Energy',
    defaultFrom: 'psi',
    defaultTo: 'bar',
    defaultValue: '35',
    units: [],
    subModes: [
      {
        id: 'pressure',
        label: 'Pressure',
        defaultFrom: 'psi',
        defaultTo: 'bar',
        defaultValue: '35',
        units: [
          { id: 'Pa', name: 'Pascal', symbol: 'Pa', asciiSymbol: 'Pa', toBase: 1, aliases: ['pascal', 'pascals'], popular: true },
          { id: 'kPa', name: 'Kilopascal', symbol: 'kPa', asciiSymbol: 'kPa', toBase: 1000, aliases: ['kilopascal'], popular: true },
          { id: 'MPa', name: 'Megapascal', symbol: 'MPa', asciiSymbol: 'MPa', toBase: 1000000, aliases: ['megapascal'], popular: false },
          { id: 'bar', name: 'Bar', symbol: 'bar', asciiSymbol: 'bar', toBase: 100000, aliases: ['bars'], popular: true },
          { id: 'psi', name: 'Pounds per Sq Inch', symbol: 'psi', asciiSymbol: 'psi', toBase: 6894.757293168361, aliases: ['psi', 'pound per square inch'], popular: true },
          { id: 'atm', name: 'Atmosphere', symbol: 'atm', asciiSymbol: 'atm', toBase: 101325, aliases: ['atmosphere'], popular: true },
          { id: 'mmHg', name: 'mmHg (Torr)', symbol: 'mmHg', asciiSymbol: 'mmHg', toBase: 133.322387415, aliases: ['torr', 'mercury'], popular: true },
        ],
      },
      {
        id: 'energy',
        label: 'Energy',
        defaultFrom: 'kcal',
        defaultTo: 'kJ',
        defaultValue: '500',
        units: [
          { id: 'J', name: 'Joule', symbol: 'J', asciiSymbol: 'J', toBase: 1, aliases: ['joules'], popular: true },
          { id: 'kJ', name: 'Kilojoule', symbol: 'kJ', asciiSymbol: 'kJ', toBase: 1000, aliases: ['kilojoules'], popular: true },
          { id: 'cal', name: 'Calorie (th)', symbol: 'cal', asciiSymbol: 'cal', toBase: 4.184, aliases: ['calorie', 'calories'], popular: true },
          { id: 'kcal', name: 'Kilocalorie (Food Cal)', symbol: 'kcal', asciiSymbol: 'kcal', toBase: 4184, aliases: ['food calorie', 'kilocalories'], popular: true },
          { id: 'Wh', name: 'Watt-hour', symbol: 'Wh', asciiSymbol: 'Wh', toBase: 3600, aliases: ['watt hour'], popular: true },
          { id: 'kWh', name: 'Kilowatt-hour', symbol: 'kWh', asciiSymbol: 'kWh', toBase: 3600000, aliases: ['kilowatt hour'], popular: true },
          { id: 'BTU', name: 'British Thermal Unit', symbol: 'BTU', asciiSymbol: 'BTU', toBase: 1055.05585262, aliases: ['btu'], popular: true },
        ],
      },
    ],
  },
];

export function getCategoryById(id: CategoryId): CategoryDefinition {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

export function getUnitsForSelection(categoryId: CategoryId, subMode?: SubModeId): UnitDefinition[] {
  const cat = getCategoryById(categoryId);
  if (cat.subModes && cat.subModes.length > 0) {
    const mode = cat.subModes.find((m) => m.id === subMode) ?? cat.subModes[0];
    return mode.units;
  }
  return cat.units;
}

export function getUnitById(
  categoryId: CategoryId,
  unitId: string,
  subMode?: SubModeId
): UnitDefinition {
  const units = getUnitsForSelection(categoryId, subMode);
  return units.find((u) => u.id === unitId) ?? units[0];
}
