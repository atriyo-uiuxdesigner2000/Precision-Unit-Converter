import { jsPDF } from 'jspdf';
import { CategoryDefinition, CategoryId, SubModeId, UnitDefinition } from '../data/units';
import {
  PrecisionMode,
  convertNumeric,
  formatForDisplay,
  getCompoundHeightHelper,
  getFormulaText,
  getReferenceBenchmarks,
} from './conversionEngine';

/**
 * Replaces Unicode symbols (degree, superscripts, arrows) with safe ASCII
 * so standard Helvetica inside jsPDF never renders garbled glyphs.
 */
function toSafeAscii(text: string): string {
  return text
    .replace(/°C/g, 'deg C')
    .replace(/°F/g, 'deg F')
    .replace(/°/g, ' deg ')
    .replace(/μm/g, 'um')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/→/g, '->')
    .replace(/↔/g, '<->')
    .replace(/×/g, 'x')
    .replace(/≈/g, '~')
    .replace(/•/g, '-')
    .replace(/—/g, '-');
}

export interface PdfExportParams {
  category: CategoryDefinition;
  subMode?: SubModeId;
  fromUnit: UnitDefinition;
  toUnit: UnitDefinition;
  inputValue: number;
  outputValue: number;
  precision: PrecisionMode;
  allUnits: UnitDefinition[];
}

export function downloadConversionPdf(params: PdfExportParams): void {
  const {
    category,
    subMode,
    fromUnit,
    toUnit,
    inputValue,
    outputValue,
    precision,
    allUnits,
  } = params;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 22;

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(30, 36, 43);
  doc.text('Unit Conversion Cheat Sheet', margin, y);

  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(90, 99, 110);
  const categoryLabel =
    category.id === 'pressure-energy' && subMode
      ? `${category.label} (${subMode === 'pressure' ? 'Pressure' : 'Energy'})`
      : category.label;
  doc.text(
    toSafeAscii(`Category: ${categoryLabel}  |  Pair: ${fromUnit.name} (${fromUnit.asciiSymbol}) to ${toUnit.name} (${toUnit.asciiSymbol})`),
    margin,
    y
  );

  y += 5;
  doc.setDrawColor(215, 218, 222);
  doc.line(margin, y, pageWidth - margin, y);

  // Active Conversion Box
  y += 10;
  doc.setFillColor(246, 248, 247);
  doc.setDrawColor(210, 220, 218);
  doc.roundedRect(margin, y, contentWidth, 26, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(47, 122, 120);
  const activeInputStr = formatForDisplay(inputValue, precision);
  const activeOutputStr = formatForDisplay(outputValue, precision);
  doc.text(
    toSafeAscii(`${activeInputStr} ${fromUnit.asciiSymbol}  =  ${activeOutputStr} ${toUnit.asciiSymbol}`),
    margin + 6,
    y + 11
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(65, 74, 84);
  const formula = toSafeAscii(`Formula: ${getFormulaText(category.id as CategoryId, fromUnit, toUnit)}`);
  doc.text(formula, margin + 6, y + 19);

  y += 32;

  const compoundHelper = getCompoundHeightHelper(
    inputValue,
    category.id,
    fromUnit.id,
    toUnit.id
  );
  if (compoundHelper) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(46, 139, 87);
    doc.text(toSafeAscii(`Compound Height: ${compoundHelper}`), margin, y);
    y += 8;
  }

  // Quick Reference Table
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(30, 36, 43);
  doc.text(
    toSafeAscii(`Quick Reference Table (${fromUnit.asciiSymbol} to ${toUnit.asciiSymbol})`),
    margin,
    y
  );

  y += 6;
  // Table Header
  doc.setFillColor(238, 243, 242);
  doc.rect(margin, y, contentWidth, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 36, 43);
  doc.text(toSafeAscii(`${fromUnit.name} (${fromUnit.asciiSymbol})`), margin + 4, y + 5.5);
  doc.text(toSafeAscii(`${toUnit.name} (${toUnit.asciiSymbol})`), margin + contentWidth / 2 + 4, y + 5.5);

  y += 8;
  const benchmarks = getReferenceBenchmarks(category.id, fromUnit.id);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);

  benchmarks.forEach((bVal, index) => {
    const converted = convertNumeric(bVal, category.id, fromUnit.id, toUnit.id, subMode);
    if (index % 2 === 1) {
      doc.setFillColor(250, 250, 248);
      doc.rect(margin, y, contentWidth, 7.5, 'F');
    }
    doc.setDrawColor(230, 232, 235);
    doc.line(margin, y + 7.5, pageWidth - margin, y + 7.5);

    doc.setTextColor(30, 36, 43);
    doc.text(
      toSafeAscii(`${formatForDisplay(bVal, 'auto')} ${fromUnit.asciiSymbol}`),
      margin + 4,
      y + 5.2
    );
    doc.text(
      toSafeAscii(`${formatForDisplay(converted, precision)} ${toUnit.asciiSymbol}`),
      margin + contentWidth / 2 + 4,
      y + 5.2
    );
    y += 7.5;
  });

  // Multi-Unit Summary
  const otherUnits = allUnits.filter((u) => u.id !== fromUnit.id).slice(0, 10);
  if (otherUnits.length > 0 && y < 235) {
    y += 12;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(30, 36, 43);
    doc.text(
      toSafeAscii(`All-at-Once Equivalents for ${activeInputStr} ${fromUnit.asciiSymbol}`),
      margin,
      y
    );

    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);

    otherUnits.forEach((unit, idx) => {
      if (y > 272) return;
      const val = convertNumeric(inputValue, category.id, fromUnit.id, unit.id, subMode);
      if (idx % 2 === 0) {
        doc.setFillColor(248, 249, 249);
        doc.rect(margin, y, contentWidth, 7, 'F');
      }
      doc.setTextColor(50, 58, 66);
      doc.text(toSafeAscii(`${unit.name} (${unit.asciiSymbol})`), margin + 4, y + 4.8);
      doc.setFont('helvetica', 'bold');
      doc.text(
        toSafeAscii(`${formatForDisplay(val, precision)} ${unit.asciiSymbol}`),
        margin + contentWidth / 2 + 4,
        y + 4.8
      );
      doc.setFont('helvetica', 'normal');
      y += 7;
    });
  }

  // Clean minimal footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(130, 138, 148);
  doc.text('Generated locally in your browser by ClearUnit', margin, 285);

  doc.save('Unit-Conversion-Sheet.pdf');
}
