import { CategoryId } from './units';

export type SeoGroup = 'Length & Area' | 'Weight & Cooking' | 'Temperature, Data & Speed';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoConversionPage {
  slug: string;
  group: SeoGroup;
  linkLabel: string;
  h1: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  categoryId: CategoryId;
  fromUnitId: string;
  toUnitId: string;
  defaultValue: string;
  guideIntro: string;
  guideBullets: [string, string, string];
  tipCards: [
    { title: string; body: string },
    { title: string; body: string },
    { title: string; body: string },
    { title: string; body: string }
  ];
  faqs: SeoFaqItem[];
}

export const HOME_SEO_CONFIG = {
  h1: 'Unit Converter',
  subtitle: 'Instant two-way math across nine everyday measurement categories.',
  metaTitle: 'ClearUnit — Instant Precision Unit Converter',
  metaDescription:
    'Free, instant bidirectional unit converter for length, weight, temperature, area, cooking volume, speed, data storage, time, and pressure/energy.',
  guideIntro:
    'ClearUnit converts measurements locally in your browser using exact SI base factors and thermodynamic formulas.',
  guideBullets: [
    'Exact SI Anchoring: Units convert via official base constants.',
    'Live Bidirectional Math: Edit From or To for instant calculation.',
    'Quick Mental Check: Remember 1 kg ≈ 2.2 lbs.',
  ] as [string, string, string],
  tipCards: [
    {
      title: 'Search Any Unit Name',
      body: 'Type sqft, gaj, lbs, or cups to filter instantly.',
    },
    {
      title: 'Control Decimal Precision',
      body: 'Switch between Auto, 2, 4, or 6 decimal places.',
    },
    {
      title: 'Pin Frequent Pairs',
      body: 'Save daily pairs locally for instant one-click reloads.',
    },
    {
      title: 'Export Clean Cheat Sheets',
      body: 'Download an ad-free A4 PDF table anytime.',
    },
  ] as [
    { title: string; body: string },
    { title: string; body: string },
    { title: string; body: string },
    { title: string; body: string }
  ],
  faqs: [
    {
      question: 'How accurate are the unit conversions on ClearUnit?',
      answer:
        'SI base constants and IEEE-754 trimming keep linear and thermal results accurate to 12 digits.',
    },
    {
      question: 'Does ClearUnit store or upload my conversion data?',
      answer:
        "No, all math and saved pairs run privately in your browser's localStorage.",
    },
    {
      question: 'Can I convert values in reverse without clicking swap?',
      answer:
        'Yes, typing directly into the To box updates the From box immediately.',
    },
    {
      question: 'Why does Data Storage use 1,024 per step?',
      answer:
        'Operating systems use binary multiples of 1,024 bytes, making 1,024 MB equal 1 GB.',
    },
  ] as SeoFaqItem[],
};

export const SEO_CONVERSIONS: SeoConversionPage[] = [
  // --- LENGTH & AREA ---
  {
    slug: 'cm-to-feet',
    group: 'Length & Area',
    linkLabel: 'CM to Feet & Inches',
    h1: 'CM to Feet & Inches Converter',
    subtitle: 'Convert centimeters to decimal feet and feet-plus-inches readouts.',
    metaTitle: 'CM to Feet & Inches Converter — Instant Height Calculator | ClearUnit',
    metaDescription:
      'Convert centimeters to feet and inches instantly with exact decimal precision, compound height breakdown, and a printable reference chart.',
    categoryId: 'length',
    fromUnitId: 'cm',
    toUnitId: 'ft',
    defaultValue: '170',
    guideIntro:
      'Convert centimeters to feet for global height sizing and blueprints using the 30.48 cm standard.',
    guideBullets: [
      'Exact Formula: Divide centimeters by 30.48 for decimal feet.',
      'Mental Math Tip: Divide cm by 30 for a fast estimate.',
      'Live Height Readout: View decimal feet and inches together automatically.',
    ],
    tipCards: [
      {
        title: 'Standard Foot Definition',
        body: 'One international foot equals 30.48 cm or 12 inches.',
      },
      {
        title: 'Avoid Decimal Confusion',
        body: 'Remember 5.5 feet equals 5 ft 6 in.',
      },
      {
        title: 'Quick Height Benchmark',
        body: '170 cm equals 5 ft 6.9 in accurately.',
      },
      {
        title: 'Two-Way Height Lookup',
        body: 'Edit the right box to convert feet into centimeters.',
      },
    ],
    faqs: [
      {
        question: 'How many feet is 170 cm?',
        answer:
          '170 cm equals 5.5774 decimal feet, or 5 feet and 6.9 inches.',
      },
      {
        question: 'Why does 5.5 feet equal 5 ft 6 in instead of 5 ft 5 in?',
        answer:
          'Because a foot has 12 inches, half a foot (0.5 ft) equals 6 inches.',
      },
      {
        question: 'What is the exact formula to convert cm to feet?',
        answer:
          'Divide centimeters by 30.48, since 12 inches × 2.54 cm equals 30.48 cm.',
      },
    ],
  },
  {
    slug: 'cm-to-inches',
    group: 'Length & Area',
    linkLabel: 'CM to Inches',
    h1: 'CM to Inches Converter',
    subtitle: 'Convert centimeters to inches accurately for screens and hardware.',
    metaTitle: 'CM to Inches Converter — Exact Metric to Inch Calculator | ClearUnit',
    metaDescription:
      'Convert cm to inches instantly using the exact 2.54 cm per inch standard. Bidirectional live math, quick table, and PDF export.',
    categoryId: 'length',
    fromUnitId: 'cm',
    toUnitId: 'in',
    defaultValue: '10',
    guideIntro:
      'Convert rulers, electronics, and tailoring sizes using the legal 2.54 cm per inch standard.',
    guideBullets: [
      'Exact Formula: Divide centimeters by 2.54 to calculate inches.',
      'Mental Math Tip: Multiply cm by 0.4 for a quick estimate.',
      'Two-Way Sizing: Type inches directly to get exact centimeters.',
    ],
    tipCards: [
      {
        title: 'Exact Legal Constant',
        body: 'One international inch equals exactly 2.54 centimeters.',
      },
      {
        title: 'Screen & Monitor Sizing',
        body: 'Divide diagonal display centimeters by 2.54 for screen inches.',
      },
      {
        title: 'Tailoring Accuracy',
        body: 'Select 2 decimals when matching waist or collar measurements.',
      },
      {
        title: 'Fast Reverse Check',
        body: 'Type inches in the To card for instant centimeters.',
      },
    ],
    faqs: [
      {
        question: 'How do I convert cm to inches accurately?',
        answer:
          'Divide centimeters by 2.54; for example, 25.4 cm divided by 2.54 equals 10 inches.',
      },
      {
        question: 'How many inches is 10 cm?',
        answer:
          '10 centimeters equals 3.937008 inches, commonly rounded to 3.94 inches.',
      },
      {
        question: 'Is 2.54 cm an exact conversion or an estimate?',
        answer:
          'It is an exact legal standard adopted globally in 1959.',
      },
    ],
  },
  {
    slug: 'km-to-miles',
    group: 'Length & Area',
    linkLabel: 'KM to Miles',
    h1: 'KM to Miles Converter',
    subtitle: 'Convert kilometers to statute miles for drives and runs.',
    metaTitle: 'KM to Miles Converter — Distance & Running Calculator | ClearUnit',
    metaDescription:
      'Convert kilometers to miles cleanly in real time. Ideal for 5K/10K runs, highway distances, and travel planning with a quick reference table.',
    categoryId: 'length',
    fromUnitId: 'km',
    toUnitId: 'mi',
    defaultValue: '10',
    guideIntro:
      'Switch effortlessly between metric highway distances and statute miles using exact SI anchoring.',
    guideBullets: [
      'Exact Formula: Divide kilometers by 1.609344 to obtain miles.',
      'Mental Math Tip: Multiply km by 0.6 for fast estimates.',
      'Live Race Splits: Type either unit to check 5K/10K paces.',
    ],
    tipCards: [
      {
        title: 'Standard Mile Length',
        body: 'One statute mile equals exactly 1.609344 kilometers.',
      },
      {
        title: 'Fibonacci Estimate Trick',
        body: 'Neighboring Fibonacci numbers match closely: 8 km ≈ 5 miles.',
      },
      {
        title: 'Marathon Distance',
        body: 'A 42.195 km marathon equals 26.219 statute miles.',
      },
      {
        title: 'Land vs Nautical Miles',
        body: 'Pick Nautical Mile in the dropdown for marine routes.',
      },
    ],
    faqs: [
      {
        question: 'How many miles is 10 km?',
        answer:
          '10 kilometers equals 6.2137 miles, commonly called 6.2 miles.',
      },
      {
        question: 'What is the easiest mental trick to convert km to miles?',
        answer:
          'Multiply kilometers by 0.6 and add roughly 3.5% for a close estimate.',
      },
      {
        question: 'Is a nautical mile the same as a land mile?',
        answer:
          'No, a statute land mile is 1.609 km while a nautical mile is 1.852 km.',
      },
    ],
  },
  {
    slug: 'sqft-to-sqm',
    group: 'Length & Area',
    linkLabel: 'Sq Ft to Sq Meters',
    h1: 'Square Feet to Square Meters Converter',
    subtitle: 'Convert floor area between square feet and square meters.',
    metaTitle: 'Square Feet to Square Meters Converter (sq ft to sq m) | ClearUnit',
    metaDescription:
      'Convert square feet (sq ft) to square meters (sq m) instantly for apartment listings, flooring estimates, and architectural plans.',
    categoryId: 'area',
    fromUnitId: 'sqft',
    toUnitId: 'sqm',
    defaultValue: '1000',
    guideIntro:
      'Compare global real estate and flooring plans accurately with two-dimensional area conversion.',
    guideBullets: [
      'Exact Formula: Multiply square feet by 0.09290304 for square meters.',
      'Mental Math Tip: Divide sq ft by 10, subtract 7%.',
      'Live Floorplans: Type either area unit for instant reverse sizing.',
    ],
    tipCards: [
      {
        title: 'Two-Dimensional Scaling',
        body: 'One square meter holds 10.7639 square feet of area.',
      },
      {
        title: 'Flooring & Tile Orders',
        body: 'Add 10% to square meters to cover tile waste.',
      },
      {
        title: 'Gaj / Sq Yard Included',
        body: 'Search gaj in the picker for plot yardage.',
      },
      {
        title: 'Instant Cost Comparison',
        body: 'Multiply price per sq ft by 10.764 per sq m.',
      },
    ],
    faqs: [
      {
        question: 'How many square meters is 1,000 sq ft?',
        answer:
          '1,000 square feet equals 92.903 square meters at 10.7639 sq ft per sq m.',
      },
      {
        question: 'Why do I divide by 10.76 instead of 3.28?',
        answer:
          'Area squares linear length, so 3.2808 × 3.2808 equals 10.7639 sq ft per sq m.',
      },
      {
        question: 'How many square yards (Gaj) are in 1,000 sq ft?',
        answer:
          'Since 1 square yard equals 9 square feet, 1,000 sq ft equals 111.11 Gaj.',
      },
    ],
  },

  // --- WEIGHT & COOKING ---
  {
    slug: 'kg-to-lbs',
    group: 'Weight & Cooking',
    linkLabel: 'KG to Pounds (lbs)',
    h1: 'KG to Pounds (lbs) Converter',
    subtitle: 'Convert kilograms to pounds instantly for fitness and luggage.',
    metaTitle: 'KG to Pounds (lbs) Converter — Exact Weight Calculator | ClearUnit',
    metaDescription:
      'Convert kilograms (kg) to pounds (lbs) accurately in real time. Perfect for body weight, gym plates, airline baggage, and parcel shipping.',
    categoryId: 'weight',
    fromUnitId: 'kg',
    toUnitId: 'lb',
    defaultValue: '70',
    guideIntro:
      'Bridge metric scales and imperial weights using the exact 0.45359237 kg per pound standard.',
    guideBullets: [
      'Exact Formula: Multiply kilograms by 2.20462262 to get pounds.',
      'Mental Math Tip: Double kg, then add 10% for lbs.',
      'Two-Way Weight Check: Edit pounds directly to calculate kilograms.',
    ],
    tipCards: [
      {
        title: 'Double + 10% Trick',
        body: 'Double the kg value and add 10% for accuracy.',
      },
      {
        title: 'Airline Baggage Rule',
        body: 'Standard 23 kg checked bags equal 50.71 pounds.',
      },
      {
        title: 'Olympic Gym Plates',
        body: 'A 20 kg Olympic barbell weighs 44.09 pounds.',
      },
      {
        title: 'Stones Also Supported',
        body: 'Check the All-at-Once grid below for weight in stones.',
      },
    ],
    faqs: [
      {
        question: 'How many pounds is 70 kg?',
        answer:
          '70 kilograms equals 154.3236 pounds, or roughly 154.3 lbs.',
      },
      {
        question: 'What is the exact number of pounds in 1 kg?',
        answer:
          'One kilogram equals 2.20462262 pounds, commonly rounded to 2.205 lbs.',
      },
      {
        question: 'How do I convert pounds back to kilograms?',
        answer:
          'Divide pounds by 2.20462, or type directly into the To box.',
      },
    ],
  },
  {
    slug: 'grams-to-ounces',
    group: 'Weight & Cooking',
    linkLabel: 'Grams to Ounces',
    h1: 'Grams to Ounces (g to oz) Converter',
    subtitle: 'Convert grams to dry ounces for baking and parcels.',
    metaTitle: 'Grams to Ounces (g to oz) Converter — Kitchen & Parcel Tool | ClearUnit',
    metaDescription:
      'Convert grams to ounces (g to oz) accurately for recipes, kitchen scales, precious metals, and shipping labels.',
    categoryId: 'weight',
    fromUnitId: 'g',
    toUnitId: 'oz',
    defaultValue: '100',
    guideIntro:
      'Convert kitchen scale grams to avoirdupois ounces using the exact 28.349523 g constant.',
    guideBullets: [
      'Exact Formula: Divide grams by 28.349523 to obtain ounces.',
      'Mental Math Tip: Divide grams by 28 for rough ounces.',
      'Live Kitchen Math: Edit either field for instant recipe scaling.',
    ],
    tipCards: [
      {
        title: 'Standard Kitchen Ounce',
        body: 'One dry ounce equals roughly 28.35 grams.',
      },
      {
        title: 'Half-Pound Reference',
        body: '227 grams equals 8 ounces, or half a pound.',
      },
      {
        title: 'Watch Weight vs Volume',
        body: 'Use grams for dry mass and ml for liquids.',
      },
      {
        title: 'Fine Coffee & Spice Dosing',
        body: 'Pick 4 decimals for small espresso or yeast weights.',
      },
    ],
    faqs: [
      {
        question: 'How many ounces is 100 grams?',
        answer:
          '100 grams equals 3.5274 ounces, usually rounded to 3.53 oz.',
      },
      {
        question: 'How many grams are in 1 ounce?',
        answer:
          'One standard avoirdupois ounce equals 28.3495 grams.',
      },
      {
        question: 'Are cooking ounces the same as fluid ounces?',
        answer:
          'No, ounces measure dry weight while fluid ounces measure liquid volume.',
      },
    ],
  },
  {
    slug: 'ml-to-cups',
    group: 'Weight & Cooking',
    linkLabel: 'ML to Cups',
    h1: 'Milliliters to Cups (ml to cups) Converter',
    subtitle: 'Convert milliliters to US cooking cups cleanly for baking.',
    metaTitle: 'Milliliters to Cups (ml to cups) Converter — Cooking Tool | ClearUnit',
    metaDescription:
      'Convert milliliters (ml) to US cups instantly for cooking and baking. Includes teaspoons, tablespoons, fluid ounces, and a quick kitchen chart.',
    categoryId: 'volume',
    fromUnitId: 'ml',
    toUnitId: 'cup',
    defaultValue: '250',
    guideIntro:
      'Translate metric liquid recipes into US customary cups using the 236.588 ml standard.',
    guideBullets: [
      'Exact Formula: Divide milliliters by 236.5882365 for US cups.',
      'Mental Math Tip: Treat 240 ml as roughly 1 US cup.',
      'Live Kitchen Grid: Compare tablespoons, teaspoons, and fluid ounces below.',
    ],
    tipCards: [
      {
        title: 'US vs Metric Cup',
        body: 'US cups hold 236.59 ml; metric cups hold 250 ml.',
      },
      {
        title: 'Spoon Benchmarks',
        body: 'One US tablespoon equals 14.79 ml, or 3 teaspoons.',
      },
      {
        title: 'Quarter-Cup Portions',
        body: 'A quarter US cup holds 59.15 ml or 4 tbsp.',
      },
      {
        title: 'Print for the Kitchen',
        body: 'Download the PDF sheet for quick kitchen reference.',
      },
    ],
    faqs: [
      {
        question: 'How many cups is 250 ml?',
        answer:
          '250 milliliters equals 1.0567 US customary cups, just slightly over 1 cup.',
      },
      {
        question: 'How many ml is 1 US cup?',
        answer:
          'One US customary cup equals 236.588 ml, often rounded to 240 ml.',
      },
      {
        question: 'Does this work for dry ingredients like flour?',
        answer:
          'Yes for volume, though weighing flour in grams gives more consistent baking results.',
      },
    ],
  },
  {
    slug: 'liters-to-gallons',
    group: 'Weight & Cooking',
    linkLabel: 'Liters to Gallons',
    h1: 'Liters to Gallons Converter',
    subtitle: 'Convert liters to US and UK gallons for tanks.',
    metaTitle: 'Liters to Gallons Converter (US & UK Imperial) | ClearUnit',
    metaDescription:
      'Convert liters to US gallons or UK Imperial gallons instantly. Compare fuel tank capacities, water volume, and batch sizes in one click.',
    categoryId: 'volume',
    fromUnitId: 'L',
    toUnitId: 'gal_us',
    defaultValue: '10',
    guideIntro:
      'Measure fuel tanks and liquid containers across US (3.7854 L) and UK (4.5461 L) standards.',
    guideBullets: [
      'Exact Formula: Divide liters by 3.785411784 for US gallons.',
      'Mental Math Tip: Divide liters by 4, add 5%.',
      'Both Gallon Types: Compare US and UK Imperial gallons below.',
    ],
    tipCards: [
      {
        title: 'US vs UK Gallon Difference',
        body: 'A UK gallon (4.55 L) is 20% larger than US.',
      },
      {
        title: 'Fuel Tank Sizing',
        body: 'A 50-liter car tank holds about 13.21 US gallons.',
      },
      {
        title: 'Water Weight Check',
        body: 'One US gallon of water weighs 3.785 kilograms.',
      },
      {
        title: 'Quart & Pint Ratios',
        body: 'One US gallon equals 4 quarts or 16 cups.',
      },
    ],
    faqs: [
      {
        question: 'How many US gallons is 10 liters?',
        answer:
          '10 liters equals 2.6417 US gallons, or 2.1997 UK Imperial gallons.',
      },
      {
        question: 'Why are US gallons smaller than UK gallons?',
        answer:
          'US gallons follow the historic 231-cubic-inch wine gallon, while UK gallons equal 10 pounds of water.',
      },
      {
        question: 'How many liters are in a 5-gallon water jug?',
        answer:
          'A standard 5 US gallon water jug holds 18.927 liters.',
      },
    ],
  },

  // --- TEMPERATURE, DATA & SPEED ---
  {
    slug: 'celsius-to-fahrenheit',
    group: 'Temperature, Data & Speed',
    linkLabel: 'Celsius to Fahrenheit',
    h1: 'Celsius to Fahrenheit (°C to °F) Converter',
    subtitle: 'Convert Celsius to Fahrenheit and Kelvin using exact math.',
    metaTitle: 'Celsius to Fahrenheit (°C to °F) Converter | ClearUnit',
    metaDescription:
      'Convert Celsius to Fahrenheit (°C to °F) instantaneously with exact linear offset math, body temperature benchmarks, and oven reference points.',
    categoryId: 'temperature',
    fromUnitId: 'c',
    toUnitId: 'f',
    defaultValue: '37',
    guideIntro:
      'Calculate weather, body heat, and oven temperatures using exact thermodynamic offset equations.',
    guideBullets: [
      'Exact Formula: Multiply °C by 1.8, then add 32.',
      'Mental Math Tip: Double °C and add 30 for weather.',
      'Live Thermal Sync: Edit °C or °F for instant results.',
    ],
    tipCards: [
      {
        title: 'Normal Body Temperature',
        body: '37 °C equals exactly 98.6 °F for body heat.',
      },
      {
        title: 'Oven Baking Benchmark',
        body: 'A 180 °C baking oven equals 356 °F.',
      },
      {
        title: 'Comfortable Room Range',
        body: '20 °C to 22 °C equals 68–71.6 °F indoors.',
      },
      {
        title: 'Kelvin Science Scale',
        body: 'Add 273.15 to Celsius to read absolute Kelvin.',
      },
    ],
    faqs: [
      {
        question: 'What is 37 °C in Fahrenheit?',
        answer:
          '37 °C equals exactly 98.6 °F, the standard human body temperature benchmark.',
      },
      {
        question: 'What is the exact formula for Celsius to Fahrenheit?',
        answer:
          'Multiply Celsius by 1.8 (or 9/5) and add 32 to get Fahrenheit.',
      },
      {
        question: 'At what temperature are Celsius and Fahrenheit equal?',
        answer:
          'Both temperature scales meet at exactly -40 degrees (-40 °C = -40 °F).',
      },
    ],
  },
  {
    slug: 'mb-to-gb',
    group: 'Temperature, Data & Speed',
    linkLabel: 'MB to GB',
    h1: 'MB to GB Data Storage Converter',
    subtitle: 'Convert megabytes to gigabytes using the 1,024 binary standard.',
    metaTitle: 'MB to GB Data Storage Converter (1024 Binary Standard) | ClearUnit',
    metaDescription:
      'Convert MB to GB (megabytes to gigabytes) instantly using the 1,024 binary standard for RAM, SSD drives, and file uploads.',
    categoryId: 'data',
    fromUnitId: 'MB',
    toUnitId: 'GB',
    defaultValue: '1024',
    guideIntro:
      'Calculate memory and file sizes cleanly using the 1,024 binary operating system standard.',
    guideBullets: [
      'Exact Formula: Divide megabytes by 1,024 to get gigabytes.',
      'Mental Math Tip: Divide MB by 1,000, subtract 2.4%.',
      'Full Binary Ladder: View KB, TB, and bits simultaneously below.',
    ],
    tipCards: [
      {
        title: '1,024 Binary Rule',
        body: 'Every binary memory tier scales by 1,024 per step.',
      },
      {
        title: 'Drive Packaging vs OS',
        body: 'Drives advertise decimal 1,000 MB, showing smaller in OS.',
      },
      {
        title: 'Common Cloud Quotas',
        body: '512 MB equals 0.5 GB; 5,120 MB equals 5 GB.',
      },
      {
        title: 'Bits vs Bytes',
        body: 'Divide internet megabits (Mbps) by 8 for megabytes.',
      },
    ],
    faqs: [
      {
        question: 'How many GB is 1,024 MB?',
        answer:
          'Using the 1,024 binary storage convention, 1,024 MB equals exactly 1 GB.',
      },
      {
        question: 'Why does a 500 GB drive show less space on my computer?',
        answer:
          'Drive makers count 1,000³ bytes per GB while operating systems divide by 1,024³ bytes (~465 GB).',
      },
      {
        question: 'How many MB are in half a gigabyte?',
        answer:
          'Half a gigabyte (0.5 GB) equals exactly 512 MB in binary memory.',
      },
    ],
  },
  {
    slug: 'kmh-to-mph',
    group: 'Temperature, Data & Speed',
    linkLabel: 'KM/H to MPH',
    h1: 'KM/H to MPH Speed Converter',
    subtitle: 'Convert km/h to mph instantly for driving and weather.',
    metaTitle: 'KM/H to MPH Speed Converter — Instant Velocity Calculator | ClearUnit',
    metaDescription:
      'Convert km/h to mph instantly for driving speed limits, cycling paces, wind gusts, and aviation knots.',
    categoryId: 'speed',
    fromUnitId: 'km/h',
    toUnitId: 'mph',
    defaultValue: '100',
    guideIntro:
      'Compare road speed limits and wind gusts across metric and imperial velocity scales.',
    guideBullets: [
      'Exact Formula: Divide km/h by 1.609344 to obtain mph.',
      'Mental Math Tip: Multiply km/h by 0.6 for fast estimates.',
      'Live Speed Check: Edit either field for instant reverse pacing.',
    ],
    tipCards: [
      {
        title: 'Classic 100 km/h Benchmark',
        body: '100 km/h equals 62.14 mph for vehicle speed tests.',
      },
      {
        title: 'Urban Speed Limits',
        body: 'A 30 km/h residential zone equals 18.6 mph.',
      },
      {
        title: 'Knots & Mach Included',
        body: 'View wind knots and Mach numbers in the grid.',
      },
      {
        title: 'Meters per Second',
        body: 'Divide km/h by 3.6 to get meters per second.',
      },
    ],
    faqs: [
      {
        question: 'How fast is 100 km/h in mph?',
        answer:
          '100 kilometers per hour equals 62.137 miles per hour, rounded to 62 mph.',
      },
      {
        question: 'What is 60 mph in km/h?',
        answer:
          '60 miles per hour equals 96.56 km/h, just under 100 km/h.',
      },
      {
        question: 'How do I convert km/h to m/s quickly?',
        answer:
          'Divide km/h by 3.6; for example, 72 km/h equals 20 m/s.',
      },
    ],
  },
  {
    slug: 'acres-to-sqft',
    group: 'Temperature, Data & Speed',
    linkLabel: 'Acres to Sq Feet',
    h1: 'Acres to Square Feet Converter',
    subtitle: 'Convert land acreage to exact square feet and hectares.',
    metaTitle: 'Acres to Square Feet Converter — Land & Lot Size Calculator | ClearUnit',
    metaDescription:
      'Convert acres to square feet instantly (1 acre = 43,560 sq ft). Ideal for land surveys, real estate lots, farming, and zoning calculations.',
    categoryId: 'area',
    fromUnitId: 'acre',
    toUnitId: 'sqft',
    defaultValue: '1',
    guideIntro:
      'Calculate property lots and land surveys using the exact 43,560 square feet per acre rule.',
    guideBullets: [
      'Exact Formula: Multiply acres by 43,560 for square feet.',
      'Mental Math Tip: Remember 0.25 acre equals ~10,890 sq ft.',
      'Live Land Sizing: Enter sq ft to compute exact acreage.',
    ],
    tipCards: [
      {
        title: 'Exact Acre Constant',
        body: 'One acre equals 43,560 sq ft or 4,840 Gaj.',
      },
      {
        title: 'Square Acre Dimensions',
        body: 'A square 1-acre parcel measures 208.71 feet per side.',
      },
      {
        title: 'Suburban Lot Reference',
        body: 'One-tenth of an acre equals 4,356 square feet.',
      },
      {
        title: 'Hectare Comparison',
        body: 'One hectare equals 2.471 acres or 107,639 sq ft.',
      },
    ],
    faqs: [
      {
        question: 'How many square feet are in 1 acre?',
        answer:
          'There are exactly 43,560 square feet in 1 international acre.',
      },
      {
        question: 'How wide and long is a square 1-acre lot?',
        answer:
          'A square 1-acre lot measures roughly 208.71 feet (63.6 meters) per side.',
      },
      {
        question: 'How many square feet is a quarter acre?',
        answer:
          'A quarter acre (0.25 acres) equals exactly 10,890 square feet.',
      },
    ],
  },
];

export function getSeoPageBySlug(slug: string): SeoConversionPage | undefined {
  return SEO_CONVERSIONS.find((p) => p.slug === slug);
}

export const SEO_GROUPS: SeoGroup[] = [
  'Length & Area',
  'Weight & Cooking',
  'Temperature, Data & Speed',
];
