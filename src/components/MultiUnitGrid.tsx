import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { CategoryId, SubModeId, UnitDefinition } from '../data/units';
import { PrecisionMode, convertNumeric, formatForDisplay } from '../utils/conversionEngine';

interface MultiUnitGridProps {
  categoryId: CategoryId;
  subMode?: SubModeId;
  units: UnitDefinition[];
  fromUnit: UnitDefinition;
  numericFromValue: number;
  precision: PrecisionMode;
  onCopyText: (text: string) => void;
}

export function MultiUnitGrid({
  categoryId,
  subMode,
  units,
  fromUnit,
  numericFromValue,
  precision,
  onCopyText,
}: MultiUnitGridProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const otherUnits = units.filter((u) => u.id !== fromUnit.id);
  const validInput = Number.isFinite(numericFromValue);
  const fromDisplay = validInput ? formatForDisplay(numericFromValue, 'auto') : '0';

  const handleCardCopy = (unit: UnitDefinition, formattedResult: string) => {
    const copyString = `${fromDisplay} ${fromUnit.symbol} = ${formattedResult} ${unit.symbol}`;
    onCopyText(copyString);
    setCopiedId(unit.id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === unit.id ? null : prev));
    }, 1400);
  };

  return (
    <section aria-labelledby="all-at-once-heading" className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="all-at-once-heading"
          className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
        >
          All-at-Once Equivalents
        </h2>
        <span className="text-xs text-[#56606B] dark:text-[#9AA4B2]">
          {validInput
            ? `${fromDisplay} ${fromUnit.symbol} equivalents · Click to copy`
            : 'Enter a number to compare units'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {otherUnits.map((unit) => {
          const val = validInput
            ? convertNumeric(numericFromValue, categoryId, fromUnit.id, unit.id, subMode)
            : NaN;
          const formatted = validInput ? formatForDisplay(val, precision) : '—';
          const isCopied = copiedId === unit.id;

          return (
            <button
              key={unit.id}
              type="button"
              disabled={!validInput}
              onClick={() => handleCardCopy(unit, formatted)}
              className="group min-h-[68px] p-3.5 rounded-xl border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] text-left transition-colors flex flex-col justify-between gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7A78] dark:focus-visible:ring-[#4FA3A0] disabled:opacity-60"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-xs text-[#56606B] dark:text-[#9AA4B2] truncate">
                  {unit.name}
                </span>
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-[#2E8B57] dark:text-[#64C18C] shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#7A8490] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                )}
              </div>
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="font-mono-tabular text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB] truncate">
                  {formatted}
                </span>
                <span className="font-mono-tabular text-xs text-[#56606B] dark:text-[#9AA4B2] shrink-0">
                  {unit.symbol}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
