import { CategoryId, SubModeId, UnitDefinition } from '../data/units';
import {
  PrecisionMode,
  convertNumeric,
  formatForDisplay,
  getReferenceBenchmarks,
} from '../utils/conversionEngine';

interface QuickReferenceTableProps {
  categoryId: CategoryId;
  subMode?: SubModeId;
  fromUnit: UnitDefinition;
  toUnit: UnitDefinition;
  precision: PrecisionMode;
  onSelectBenchmark: (value: number) => void;
}

export function QuickReferenceTable({
  categoryId,
  subMode,
  fromUnit,
  toUnit,
  precision,
  onSelectBenchmark,
}: QuickReferenceTableProps) {
  const benchmarks = getReferenceBenchmarks(categoryId, fromUnit.id);

  return (
    <section
      id="reference-table"
      aria-labelledby="quick-ref-heading"
      className="rounded-xl border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] overflow-hidden"
    >
      <div className="px-4 sm:px-5 py-3.5 border-b border-[#E4E2DC] dark:border-[#2E3640] flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="quick-ref-heading"
          className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
        >
          Quick Reference Table
        </h2>
        <span className="text-xs text-[#56606B] dark:text-[#9AA4B2]">
          {fromUnit.symbol} to {toUnit.symbol} · Click row to load
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#E4E2DC] dark:border-[#2E3640] bg-[#FAF9F6] dark:bg-[#1B1F24]/70">
              <th
                scope="col"
                className="px-4 sm:px-5 py-2.5 text-left font-medium text-xs text-[#56606B] dark:text-[#9AA4B2]"
              >
                {fromUnit.name} ({fromUnit.symbol})
              </th>
              <th
                scope="col"
                className="px-4 sm:px-5 py-2.5 text-right font-medium text-xs text-[#56606B] dark:text-[#9AA4B2]"
              >
                {toUnit.name} ({toUnit.symbol})
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E2DC]/70 dark:divide-[#2E3640]/80">
            {benchmarks.map((val) => {
              const converted = convertNumeric(val, categoryId, fromUnit.id, toUnit.id, subMode);
              return (
                <tr
                  key={val}
                  onClick={() => onSelectBenchmark(val)}
                  className="cursor-pointer hover:bg-[#D9EFE5]/35 dark:hover:bg-[#2F7A78]/15 transition-colors"
                >
                  <td className="px-4 sm:px-5 py-2.5 font-mono-tabular text-[#1E242B] dark:text-[#E6E8EB] min-h-[44px]">
                    {formatForDisplay(val, 'auto')}{' '}
                    <span className="text-xs text-[#56606B] dark:text-[#9AA4B2]">
                      {fromUnit.symbol}
                    </span>
                  </td>
                  <td className="px-4 sm:px-5 py-2.5 text-right font-mono-tabular font-medium text-[#1E242B] dark:text-[#E6E8EB]">
                    {formatForDisplay(converted, precision)}{' '}
                    <span className="text-xs font-normal text-[#56606B] dark:text-[#9AA4B2]">
                      {toUnit.symbol}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
