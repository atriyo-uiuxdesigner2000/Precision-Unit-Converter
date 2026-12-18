import { Bookmark, Clock, Trash2, X } from 'lucide-react';
import { CategoryId, SubModeId, getUnitById } from '../data/units';

export interface PinnedPair {
  id: string;
  categoryId: CategoryId;
  subMode?: SubModeId;
  fromUnitId: string;
  toUnitId: string;
}

export interface HistoryEntry {
  id: string;
  categoryId: CategoryId;
  subMode?: SubModeId;
  fromUnitId: string;
  toUnitId: string;
  fromValue: string;
  toValue: string;
  timestamp: number;
}

interface FavoritesAndHistoryProps {
  pinnedPairs: PinnedPair[];
  history: HistoryEntry[];
  onLoadPair: (pair: {
    categoryId: CategoryId;
    subMode?: SubModeId;
    fromUnitId: string;
    toUnitId: string;
    fromValue?: string;
  }) => void;
  onRemovePinned: (id: string) => void;
  onClearHistory: () => void;
}

export function FavoritesAndHistory({
  pinnedPairs,
  history,
  onLoadPair,
  onRemovePinned,
  onClearHistory,
}: FavoritesAndHistoryProps) {
  return (
    <section
      id="saved-workspace"
      aria-labelledby="saved-heading"
      className="rounded-xl border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] p-4 sm:p-5 space-y-5"
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          id="saved-heading"
          className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
        >
          Saved &amp; Recent
        </h2>
        <span className="text-xs text-[#56606B] dark:text-[#9AA4B2]">
          Saved locally
        </span>
      </div>

      {/* Pinned Favorite Pairs */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#56606B] dark:text-[#9AA4B2]">
          <Bookmark className="w-3.5 h-3.5 text-[#2F7A78] dark:text-[#4FA3A0]" />
          <span>Pinned Favorite Pairs</span>
        </div>

        {pinnedPairs.length === 0 ? (
          <p className="text-xs text-[#7A8490] dark:text-[#8B95A3] py-1">
            No pinned pairs yet. Click Pin Pair to save shortcuts.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {pinnedPairs.map((pair) => {
              const fromUnit = getUnitById(pair.categoryId, pair.fromUnitId, pair.subMode);
              const toUnit = getUnitById(pair.categoryId, pair.toUnitId, pair.subMode);

              return (
                <div
                  key={pair.id}
                  className="inline-flex items-center rounded-lg border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FAF9F6] dark:bg-[#1B1F24] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onLoadPair({
                        categoryId: pair.categoryId,
                        subMode: pair.subMode,
                        fromUnitId: pair.fromUnitId,
                        toUnitId: pair.toUnitId,
                      })
                    }
                    className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-[#1E242B] dark:text-[#E6E8EB] hover:text-[#2F7A78] dark:hover:text-[#4FA3A0] transition-colors whitespace-nowrap"
                  >
                    {fromUnit.symbol} &rarr; {toUnit.symbol}
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove pinned pair ${fromUnit.symbol} to ${toUnit.symbol}`}
                    onClick={() => onRemovePinned(pair.id)}
                    className="min-h-[40px] min-w-[36px] flex items-center justify-center border-l border-[#E4E2DC] dark:border-[#2E3640] text-[#7A8490] hover:text-[#1E242B] dark:hover:text-[#E6E8EB] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="border-t border-[#E4E2DC]/70 dark:border-[#2E3640]/80" />

      {/* Recent 5 Conversions */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#56606B] dark:text-[#9AA4B2]">
            <Clock className="w-3.5 h-3.5 text-[#2F7A78] dark:text-[#4FA3A0]" />
            <span>Last 5 Conversions</span>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1 text-xs text-[#56606B] dark:text-[#9AA4B2] hover:text-[#1E242B] dark:hover:text-[#E6E8EB] py-1 px-2 rounded transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="text-xs text-[#7A8490] dark:text-[#8B95A3] py-1">
            Recent conversions appear here for one-click reload.
          </p>
        ) : (
          <div className="divide-y divide-[#E4E2DC]/70 dark:divide-[#2E3640]/80">
            {history.map((item) => {
              const fromUnit = getUnitById(item.categoryId, item.fromUnitId, item.subMode);
              const toUnit = getUnitById(item.categoryId, item.toUnitId, item.subMode);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    onLoadPair({
                      categoryId: item.categoryId,
                      subMode: item.subMode,
                      fromUnitId: item.fromUnitId,
                      toUnitId: item.toUnitId,
                      fromValue: item.fromValue,
                    })
                  }
                  className="w-full min-h-[44px] py-2 px-2 -mx-2 rounded-lg flex items-center justify-between gap-3 text-left hover:bg-[#FAF9F6] dark:hover:bg-[#1B1F24] transition-colors"
                >
                  <span className="font-mono-tabular text-xs sm:text-sm text-[#1E242B] dark:text-[#E6E8EB] truncate">
                    {item.fromValue} {fromUnit.symbol} = {item.toValue} {toUnit.symbol}
                  </span>
                  <span className="text-xs text-[#2F7A78] dark:text-[#4FA3A0] shrink-0 font-medium">
                    Reload
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
