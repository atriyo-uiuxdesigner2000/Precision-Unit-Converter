import { CategoryId, SubModeId, UnitDefinition, getUnitById } from '../data/units';

export type PrecisionMode = 'auto' | '2' | '4' | '6';

/**
 * Cleanly snaps IEEE-754 floating point noise (e.g., 0.30000000000000004 -> 0.3)
 */
export function snapFloat(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (Object.is(value, -0) || Math.abs(value) < 1e-14) return 0;
  return Number(value.toPrecision(12));
}

export function convertNumeric(
  value: number,
  categoryId: CategoryId,
  fromUnitId: string,
  toUnitId: string,
  subMode?: SubModeId
): number {
  if (!Number.isFinite(value)) return NaN;
  if (fromUnitId === toUnitId) return snapFloat(value);

  if (categoryId === 'temperature') {
    let celsius: number;
    if (fromUnitId === 'c') {
      celsius = value;
    } else if (fromUnitId === 'f') {
      celsius = ((value - 32) * 5) / 9;
    } else {
      // Kelvin
      celsius = value - 273.15;
    }

    let result: number;
    if (toUnitId === 'c') {
      result = celsius;
    } else if (toUnitId === 'f') {
      result = (celsius * 9) / 5 + 32;
    } else {
      result = celsius + 273.15;
    }
    return snapFloat(result);
  }

  const fromUnit = getUnitById(categoryId, fromUnitId, subMode);
  const toUnit = getUnitById(categoryId, toUnitId, subMode);
  const baseValue = value * fromUnit.toBase;
  const converted = baseValue / toUnit.toBase;
  return snapFloat(converted);
}

/**
 * Formats a number for input fields (no thousands commas so typing stays seamless)
 */
export function formatForInput(value: number, precision: PrecisionMode): string {
  if (!Number.isFinite(value)) return '';
  const snapped = snapFloat(value);
  if (snapped === 0) return '0';

  if (precision !== 'auto') {
    const decimals = Number(precision);
    const fixed = snapped.toFixed(decimals);
    return fixed === '-0.' + '0'.repeat(decimals) ? (0).toFixed(decimals) : fixed;
  }

  const abs = Math.abs(snapped);
  if (abs >= 1e12 || (abs > 0 && abs < 1e-6)) {
    return snapped.toExponential(6).replace(/\.?0+e/, 'e');
  }

  // Up to 6 meaningful decimals without trailing zeros
  const rounded = Number(snapped.toFixed(6));
  if (rounded === 0) {
    return Number(snapped.toPrecision(6)).toString();
  }
  return rounded.toString();
}

/**
 * Formats a number for clean visual readouts, tables, and copy strings (with grouping)
 */
export function formatForDisplay(value: number, precision: PrecisionMode): string {
  if (!Number.isFinite(value)) return '—';
  const snapped = snapFloat(value);
  if (snapped === 0) {
    return precision === 'auto' ? '0' : (0).toFixed(Number(precision));
  }

  if (precision !== 'auto') {
    const decimals = Number(precision);
    return snapped.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  const abs = Math.abs(snapped);
  if (abs >= 1e12 || (abs > 0 && abs < 1e-6)) {
    return snapped.toExponential(6).replace(/\.?0+e/, 'e');
  }

  const maxDecimals = abs >= 1000 ? 4 : 6;
  return snapped.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  });
}

/**
 * Returns a crisp plain-English formula strip for the active pair
 */
export function getFormulaText(
  categoryId: CategoryId,
  fromUnit: UnitDefinition,
  toUnit: UnitDefinition
): string {
  if (fromUnit.id === toUnit.id) {
    return `1 ${fromUnit.symbol} equals 1 ${toUnit.symbol} (identical units)`;
  }

  if (categoryId === 'temperature') {
    const pair = `${fromUnit.id}->${toUnit.id}`;
    switch (pair) {
      case 'c->f':
        return 'Multiply the °C value by 9/5 (1.8), then add 32';
      case 'f->c':
        return 'Subtract 32 from °F, then multiply by 5/9 (0.5556)';
      case 'c->k':
        return 'Add 273.15 to the Celsius value';
      case 'k->c':
        return 'Subtract 273.15 from the Kelvin value';
      case 'f->k':
        return 'Subtract 32, multiply by 5/9, then add 273.15';
      case 'k->f':
        return 'Subtract 273.15, multiply by 9/5, then add 32';
      default:
        return 'Direct thermodynamic temperature scale conversion';
    }
  }

  const ratio = snapFloat(fromUnit.toBase / toUnit.toBase);
  const inverseRatio = snapFloat(toUnit.toBase / fromUnit.toBase);

  const dataNote = categoryId === 'data' ? ' (1024 binary standard)' : '';

  if (ratio >= 1) {
    const factorStr = formatRatio(ratio);
    return `Multiply the ${fromUnit.symbol} value by ${factorStr}${dataNote}`;
  }
  const divisorStr = formatRatio(inverseRatio);
  return `Divide the ${fromUnit.symbol} value by ${divisorStr}${dataNote}`;
}

function formatRatio(num: number): string {
  if (num >= 1e9 || (num > 0 && num < 1e-5)) {
    return num.toExponential(5).replace(/\.?0+e/, 'e');
  }
  return Number(num.toPrecision(6)).toString();
}

/**
 * Compound Height Helper:
 * Whenever Length is converted between metric (cm/m) and imperial (ft/in),
 * formats a clean feet & inches readout (e.g., "175 cm = 5 ft 8.9 in").
 */
export function getCompoundHeightHelper(
  numericFromValue: number,
  categoryId: CategoryId,
  fromUnitId: string,
  toUnitId: string
): string | null {
  if (categoryId !== 'length' || !Number.isFinite(numericFromValue)) return null;

  const isMetricToImperial =
    (fromUnitId === 'cm' || fromUnitId === 'm') && (toUnitId === 'ft' || toUnitId === 'in');
  const isImperialToMetric =
    (fromUnitId === 'ft' || fromUnitId === 'in') && (toUnitId === 'cm' || toUnitId === 'm');

  if (!isMetricToImperial && !isImperialToMetric) return null;

  const absVal = Math.abs(numericFromValue);
  const sign = numericFromValue < 0 ? '-' : '';

  if (isMetricToImperial) {
    const totalInches =
      fromUnitId === 'cm' ? absVal / 2.54 : (absVal * 100) / 2.54;
    let feet = Math.floor(totalInches / 12);
    let inches = Number((totalInches - feet * 12).toFixed(1));
    if (inches >= 12) {
      feet += 1;
      inches = 0;
    }
    const sourceDisplay = formatForDisplay(numericFromValue, 'auto');
    const unitLabel = fromUnitId === 'cm' ? 'cm' : 'm';
    return `${sourceDisplay} ${unitLabel} = ${sign}${feet} ft ${inches} in`;
  }

  // Imperial -> Metric: show feet & inches breakdown on the imperial side alongside exact cm
  const totalInches = fromUnitId === 'ft' ? absVal * 12 : absVal;
  let feet = Math.floor(totalInches / 12);
  let inches = Number((totalInches - feet * 12).toFixed(1));
  if (inches >= 12) {
    feet += 1;
    inches = 0;
  }
  const cmValue = totalInches * 2.54 * (numericFromValue < 0 ? -1 : 1);
  return `${sign}${feet} ft ${inches} in = ${formatForDisplay(cmValue, '2')} cm`;
}

/**
 * Benchmark values for Quick Reference Table
 */
export function getReferenceBenchmarks(
  categoryId: CategoryId,
  fromUnitId: string
): number[] {
  if (categoryId === 'temperature') {
    if (fromUnitId === 'c') return [-10, 0, 20, 37, 100, 180];
    if (fromUnitId === 'f') return [0, 32, 68, 98.6, 212, 350];
    return [0, 273.15, 293.15, 310.15, 373.15, 453.15];
  }
  if (categoryId === 'data') {
    return [1, 5, 10, 64, 512, 1024];
  }
  return [1, 5, 10, 25, 50, 100];
}
