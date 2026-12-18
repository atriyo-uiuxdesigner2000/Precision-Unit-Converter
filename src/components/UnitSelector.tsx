import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import { UnitDefinition } from '../data/units';

interface UnitSelectorProps {
  label: string;
  units: UnitDefinition[];
  selectedUnitId: string;
  onSelect: (unitId: string) => void;
  align?: 'left' | 'right';
}

export function UnitSelector({
  label,
  units,
  selectedUnitId,
  onSelect,
}: UnitSelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedUnit = useMemo(
    () => units.find((u) => u.id === selectedUnitId) ?? units[0],
    [units, selectedUnitId]
  );

  const filteredUnits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return units;
    return units.filter((u) => {
      return (
        u.name.toLowerCase().includes(q) ||
        u.symbol.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q) ||
        u.aliases.some((alias) => alias.toLowerCase().includes(q))
      );
    });
  }, [units, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setHighlightedIndex(0);
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredUnits.length === 0 ? 0 : (prev + 1) % filteredUnits.length
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredUnits.length === 0
          ? 0
          : (prev - 1 + filteredUnits.length) % filteredUnits.length
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredUnits[highlightedIndex];
      if (target) {
        onSelect(target.id);
        setOpen(false);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label} unit: ${selectedUnit.name}`}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full min-h-[44px] flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FAF9F6] dark:bg-[#1B1F24] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7A78] dark:focus-visible:ring-[#4FA3A0]"
      >
        <span className="flex items-baseline gap-2 min-w-0">
          <span className="font-medium text-sm text-[#1E242B] dark:text-[#E6E8EB] truncate">
            {selectedUnit.name}
          </span>
          <span className="font-mono-tabular text-xs text-[#56606B] dark:text-[#9AA4B2] shrink-0">
            {selectedUnit.symbol}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#56606B] dark:text-[#9AA4B2] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={`Select ${label} unit`}
          className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded-xl border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] shadow-lg overflow-hidden"
        >
          <div className="p-2 border-b border-[#E4E2DC] dark:border-[#2E3640]">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#56606B] dark:text-[#9AA4B2] absolute left-3 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                placeholder="Search (e.g. inch, sqft, gb, gaj)..."
                className="w-full min-h-[40px] pl-9 pr-3 py-1.5 text-sm rounded-lg bg-[#FAF9F6] dark:bg-[#1B1F24] border border-[#E4E2DC] dark:border-[#2E3640] text-[#1E242B] dark:text-[#E6E8EB] placeholder:text-[#7A8490] focus:outline-none focus:border-[#2F7A78] dark:focus:border-[#4FA3A0]"
              />
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto py-1">
            {filteredUnits.length === 0 ? (
              <div className="px-4 py-5 text-center text-sm text-[#56606B] dark:text-[#9AA4B2]">
                No matching units for &ldquo;{query}&rdquo;
              </div>
            ) : (
              filteredUnits.map((unit, idx) => {
                const isSelected = unit.id === selectedUnit.id;
                const isHighlighted = idx === highlightedIndex;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={() => {
                      onSelect(unit.id);
                      setOpen(false);
                    }}
                    className={`w-full min-h-[44px] px-3.5 py-2 flex items-center justify-between gap-2 text-left text-sm transition-colors ${
                      isSelected
                        ? 'bg-[#D9EFE5]/60 dark:bg-[#2F7A78]/25 text-[#1E242B] dark:text-[#E6E8EB] font-medium'
                        : isHighlighted
                        ? 'bg-[#FAF9F6] dark:bg-[#1B1F24] text-[#1E242B] dark:text-[#E6E8EB]'
                        : 'text-[#1E242B] dark:text-[#E6E8EB]'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="truncate">{unit.name}</span>
                    </span>
                    <span className="flex items-center gap-2 shrink-0">
                      <span className="font-mono-tabular text-xs text-[#56606B] dark:text-[#9AA4B2]">
                        {unit.symbol}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#2F7A78] dark:text-[#4FA3A0]" />
                      )}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
