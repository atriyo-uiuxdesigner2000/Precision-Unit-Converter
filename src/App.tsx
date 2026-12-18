import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  Check,
  Copy,
  FileDown,
  Moon,
  Sun,
} from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  SubModeId,
  getCategoryById,
  getUnitById,
  getUnitsForSelection,
} from './data/units';
import { SeoConversionPage, getSeoPageBySlug } from './data/seoConversions';
import {
  PrecisionMode,
  convertNumeric,
  formatForDisplay,
  formatForInput,
  getCompoundHeightHelper,
  getFormulaText,
} from './utils/conversionEngine';
import { syncHeadSeo } from './utils/seoManager';
import { downloadConversionPdf } from './utils/pdfExport';
import { UnitSelector } from './components/UnitSelector';
import { MultiUnitGrid } from './components/MultiUnitGrid';
import { QuickReferenceTable } from './components/QuickReferenceTable';
import {
  FavoritesAndHistory,
  HistoryEntry,
  PinnedPair,
} from './components/FavoritesAndHistory';
import { AdSenseReserveSlot } from './components/AdSenseReserveSlot';
import { SeoContentSection } from './components/SeoContentSection';

const THEME_STORAGE_KEY = 'clearunit_theme';
const PINNED_STORAGE_KEY = 'clearunit_pinned_pairs';
const HISTORY_STORAGE_KEY = 'clearunit_history';

function parseSeoFromPathname(pathname: string): {
  seoPage: SeoConversionPage | null;
  shouldReplaceRoot: boolean;
} {
  if (pathname === '/' || pathname === '') {
    return { seoPage: null, shouldReplaceRoot: false };
  }
  const match = pathname.match(/^\/convert\/([^/]+)\/?$/);
  if (match) {
    const found = getSeoPageBySlug(match[1]);
    if (found) {
      return { seoPage: found, shouldReplaceRoot: false };
    }
  }
  return { seoPage: null, shouldReplaceRoot: true };
}

function loadInitialPinned(): PinnedPair[] {
  try {
    const raw = localStorage.getItem(PINNED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function parseNumericInput(raw: string): number {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '' || cleaned === '-' || cleaned === '.' || cleaned === '-.') {
    return NaN;
  }
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

export default function App() {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  // Route & SEO page state
  const initialRoute = useMemo(
    () => parseSeoFromPathname(typeof window !== 'undefined' ? window.location.pathname : '/'),
    []
  );
  const [activeSeoPage, setActiveSeoPage] = useState<SeoConversionPage | null>(
    initialRoute.seoPage
  );

  // Converter state
  const [categoryId, setCategoryId] = useState<CategoryId>(
    initialRoute.seoPage ? initialRoute.seoPage.categoryId : 'length'
  );
  const [subMode, setSubMode] = useState<SubModeId>('pressure');
  const [fromUnitId, setFromUnitId] = useState<string>(
    initialRoute.seoPage ? initialRoute.seoPage.fromUnitId : 'cm'
  );
  const [toUnitId, setToUnitId] = useState<string>(
    initialRoute.seoPage ? initialRoute.seoPage.toUnitId : 'ft'
  );
  const [precision, setPrecision] = useState<PrecisionMode>('auto');

  const initialDefaultValue = initialRoute.seoPage
    ? initialRoute.seoPage.defaultValue
    : '175';

  const [fromText, setFromText] = useState<string>(initialDefaultValue);
  const [toText, setToText] = useState<string>(() => {
    const startCat = initialRoute.seoPage ? initialRoute.seoPage.categoryId : 'length';
    const startFrom = initialRoute.seoPage ? initialRoute.seoPage.fromUnitId : 'cm';
    const startTo = initialRoute.seoPage ? initialRoute.seoPage.toUnitId : 'ft';
    const num = parseNumericInput(initialDefaultValue);
    return formatForInput(convertNumeric(num, startCat, startFrom, startTo), 'auto');
  });
  const [activeSide, setActiveSide] = useState<'from' | 'to'>('from');

  // LocalStorage persisted state
  const [pinnedPairs, setPinnedPairs] = useState<PinnedPair[]>(loadInitialPinned);
  const [history, setHistory] = useState<HistoryEntry[]>(loadInitialHistory);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  // Theme effect
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Persist pinned & history
  useEffect(() => {
    try {
      localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(pinnedPairs));
    } catch {
      // Ignore storage errors
    }
  }, [pinnedPairs]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage errors
    }
  }, [history]);

  // Gracefully replace unknown initial URLs to '/'
  useEffect(() => {
    if (initialRoute.shouldReplaceRoot) {
      window.history.replaceState(null, '', '/');
    }
  }, [initialRoute.shouldReplaceRoot]);

  // Sync <head> metadata & JSON-LD whenever route changes
  useEffect(() => {
    syncHeadSeo(activeSeoPage);
  }, [activeSeoPage]);

  const applySeoPage = useCallback(
    (page: SeoConversionPage | null) => {
      setActiveSeoPage(page);
      if (page) {
        setCategoryId(page.categoryId);
        setFromUnitId(page.fromUnitId);
        setToUnitId(page.toUnitId);
        setFromText(page.defaultValue);
        setActiveSide('from');
        const num = parseNumericInput(page.defaultValue);
        const converted = convertNumeric(
          num,
          page.categoryId,
          page.fromUnitId,
          page.toUnitId
        );
        setToText(formatForInput(converted, precision));
      } else {
        const homeCat = getCategoryById('length');
        setCategoryId('length');
        setFromUnitId(homeCat.defaultFrom);
        setToUnitId(homeCat.defaultTo);
        setFromText(homeCat.defaultValue);
        setActiveSide('from');
        const num = parseNumericInput(homeCat.defaultValue);
        const converted = convertNumeric(
          num,
          'length',
          homeCat.defaultFrom,
          homeCat.defaultTo
        );
        setToText(formatForInput(converted, precision));
      }
    },
    [precision]
  );

  // Handle browser back/forward
  useEffect(() => {
    const onPopState = () => {
      const { seoPage, shouldReplaceRoot } = parseSeoFromPathname(
        window.location.pathname
      );
      if (shouldReplaceRoot) {
        window.history.replaceState(null, '', '/');
      }
      applySeoPage(seoPage);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [applySeoPage]);

  const navigateTo = useCallback(
    (path: string) => {
      if (window.location.pathname !== path) {
        window.history.pushState(null, '', path);
      }
      const { seoPage, shouldReplaceRoot } = parseSeoFromPathname(path);
      if (shouldReplaceRoot) {
        window.history.replaceState(null, '', '/');
      }
      applySeoPage(seoPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [applySeoPage]
  );

  // Derived active category & units
  const activeCategory = useMemo(() => getCategoryById(categoryId), [categoryId]);
  const effectiveSubMode =
    categoryId === 'pressure-energy' ? subMode : undefined;

  const activeUnits = useMemo(
    () => getUnitsForSelection(categoryId, effectiveSubMode),
    [categoryId, effectiveSubMode]
  );

  const fromUnit = useMemo(
    () => getUnitById(categoryId, fromUnitId, effectiveSubMode),
    [categoryId, fromUnitId, effectiveSubMode]
  );

  const toUnit = useMemo(
    () => getUnitById(categoryId, toUnitId, effectiveSubMode),
    [categoryId, toUnitId, effectiveSubMode]
  );

  // Numeric representations
  const numericFrom = useMemo(() => parseNumericInput(fromText), [fromText]);
  const numericTo = useMemo(() => parseNumericInput(toText), [toText]);

  const recordHistory = useCallback(
    (
      catId: CategoryId,
      mode: SubModeId | undefined,
      fId: string,
      tId: string,
      fValNum: number,
      tValNum: number,
      prec: PrecisionMode
    ) => {
      if (!Number.isFinite(fValNum) || !Number.isFinite(tValNum)) return;
      const fStr = formatForDisplay(fValNum, 'auto');
      const tStr = formatForDisplay(tValNum, prec);

      setHistory((prev) => {
        const filtered = prev.filter(
          (item) =>
            !(
              item.categoryId === catId &&
              item.subMode === mode &&
              item.fromUnitId === fId &&
              item.toUnitId === tId &&
              item.fromValue === fStr
            )
        );
        const next: HistoryEntry = {
          id: `${catId}-${fId}-${tId}-${fStr}`,
          categoryId: catId,
          subMode: mode,
          fromUnitId: fId,
          toUnitId: tId,
          fromValue: fStr,
          toValue: tStr,
          timestamp: Date.now(),
        };
        return [next, ...filtered].slice(0, 5);
      });
    },
    []
  );

  // Debounced history recording on input edits
  useEffect(() => {
    if (!Number.isFinite(numericFrom) || !Number.isFinite(numericTo)) return;
    const timer = window.setTimeout(() => {
      recordHistory(
        categoryId,
        effectiveSubMode,
        fromUnit.id,
        toUnit.id,
        numericFrom,
        numericTo,
        precision
      );
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [
    categoryId,
    effectiveSubMode,
    fromUnit.id,
    toUnit.id,
    numericFrom,
    numericTo,
    precision,
    recordHistory,
  ]);

  // Handlers
  const handleSelectCategory = (nextCatId: CategoryId) => {
    const cat = getCategoryById(nextCatId);
    setActiveSeoPage(null);
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }

    setCategoryId(nextCatId);
    if (cat.subModes && cat.subModes.length > 0) {
      const modeObj = cat.subModes.find((m) => m.id === subMode) ?? cat.subModes[0];
      setSubMode(modeObj.id);
      setFromUnitId(modeObj.defaultFrom);
      setToUnitId(modeObj.defaultTo);
      setFromText(modeObj.defaultValue);
      setActiveSide('from');
      const num = parseNumericInput(modeObj.defaultValue);
      setToText(
        formatForInput(
          convertNumeric(num, nextCatId, modeObj.defaultFrom, modeObj.defaultTo, modeObj.id),
          precision
        )
      );
    } else {
      setFromUnitId(cat.defaultFrom);
      setToUnitId(cat.defaultTo);
      setFromText(cat.defaultValue);
      setActiveSide('from');
      const num = parseNumericInput(cat.defaultValue);
      setToText(
        formatForInput(
          convertNumeric(num, nextCatId, cat.defaultFrom, cat.defaultTo),
          precision
        )
      );
    }
  };

  const handleSelectSubMode = (nextMode: SubModeId) => {
    setSubMode(nextMode);
    const modeObj = activeCategory.subModes?.find((m) => m.id === nextMode);
    if (!modeObj) return;
    setFromUnitId(modeObj.defaultFrom);
    setToUnitId(modeObj.defaultTo);
    setFromText(modeObj.defaultValue);
    setActiveSide('from');
    const num = parseNumericInput(modeObj.defaultValue);
    setToText(
      formatForInput(
        convertNumeric(num, categoryId, modeObj.defaultFrom, modeObj.defaultTo, nextMode),
        precision
      )
    );
  };

  const handleFromInputChange = (val: string) => {
    // Allow valid numeric typing characters
    if (val !== '' && !/^-?\d*\.?\d*$/.test(val)) return;
    setActiveSide('from');
    setFromText(val);
    const num = parseNumericInput(val);
    if (!Number.isFinite(num)) {
      setToText('');
      return;
    }
    const converted = convertNumeric(
      num,
      categoryId,
      fromUnit.id,
      toUnit.id,
      effectiveSubMode
    );
    setToText(formatForInput(converted, precision));
  };

  const handleToInputChange = (val: string) => {
    if (val !== '' && !/^-?\d*\.?\d*$/.test(val)) return;
    setActiveSide('to');
    setToText(val);
    const num = parseNumericInput(val);
    if (!Number.isFinite(num)) {
      setFromText('');
      return;
    }
    const converted = convertNumeric(
      num,
      categoryId,
      toUnit.id,
      fromUnit.id,
      effectiveSubMode
    );
    setFromText(formatForInput(converted, precision));
  };

  const handleFromUnitChange = (nextUnitId: string) => {
    setFromUnitId(nextUnitId);
    if (activeSide === 'from') {
      const num = parseNumericInput(fromText);
      if (Number.isFinite(num)) {
        const converted = convertNumeric(
          num,
          categoryId,
          nextUnitId,
          toUnit.id,
          effectiveSubMode
        );
        setToText(formatForInput(converted, precision));
      }
    } else {
      const num = parseNumericInput(toText);
      if (Number.isFinite(num)) {
        const converted = convertNumeric(
          num,
          categoryId,
          toUnit.id,
          nextUnitId,
          effectiveSubMode
        );
        setFromText(formatForInput(converted, precision));
      }
    }
  };

  const handleToUnitChange = (nextUnitId: string) => {
    setToUnitId(nextUnitId);
    if (activeSide === 'from') {
      const num = parseNumericInput(fromText);
      if (Number.isFinite(num)) {
        const converted = convertNumeric(
          num,
          categoryId,
          fromUnit.id,
          nextUnitId,
          effectiveSubMode
        );
        setToText(formatForInput(converted, precision));
      }
    } else {
      const num = parseNumericInput(toText);
      if (Number.isFinite(num)) {
        const converted = convertNumeric(
          num,
          categoryId,
          nextUnitId,
          fromUnit.id,
          effectiveSubMode
        );
        setFromText(formatForInput(converted, precision));
      }
    }
  };

  const handleSwap = () => {
    const prevFromId = fromUnit.id;
    const prevToId = toUnit.id;
    setFromUnitId(prevToId);
    setToUnitId(prevFromId);

    if (activeSide === 'from') {
      const num = parseNumericInput(fromText);
      if (Number.isFinite(num)) {
        const converted = convertNumeric(
          num,
          categoryId,
          prevToId,
          prevFromId,
          effectiveSubMode
        );
        setToText(formatForInput(converted, precision));
      }
    } else {
      const num = parseNumericInput(toText);
      if (Number.isFinite(num)) {
        const converted = convertNumeric(
          num,
          categoryId,
          prevFromId,
          prevToId,
          effectiveSubMode
        );
        setFromText(formatForInput(converted, precision));
      }
    }
  };

  const handlePrecisionChange = (nextPrec: PrecisionMode) => {
    setPrecision(nextPrec);
    if (activeSide === 'from') {
      const num = parseNumericInput(fromText);
      if (Number.isFinite(num)) {
        const converted = convertNumeric(
          num,
          categoryId,
          fromUnit.id,
          toUnit.id,
          effectiveSubMode
        );
        setToText(formatForInput(converted, nextPrec));
      }
    } else {
      const num = parseNumericInput(toText);
      if (Number.isFinite(num)) {
        const converted = convertNumeric(
          num,
          categoryId,
          toUnit.id,
          fromUnit.id,
          effectiveSubMode
        );
        setFromText(formatForInput(converted, nextPrec));
      }
    }
  };

  const handleLoadBenchmark = (val: number) => {
    const str = formatForInput(val, 'auto');
    setActiveSide('from');
    setFromText(str);
    const converted = convertNumeric(
      val,
      categoryId,
      fromUnit.id,
      toUnit.id,
      effectiveSubMode
    );
    setToText(formatForInput(converted, precision));
  };

  const copyToClipboard = useCallback(
    async (text: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        showToast('Copied!');
      } catch {
        showToast('Copy failed');
      }
    },
    [showToast]
  );

  const handleCopyActiveResult = () => {
    if (!Number.isFinite(numericFrom) || !Number.isFinite(numericTo)) return;
    const formatted = `${formatForDisplay(numericFrom, 'auto')} ${fromUnit.symbol} = ${formatForDisplay(numericTo, precision)} ${toUnit.symbol}`;
    copyToClipboard(formatted);
    recordHistory(
      categoryId,
      effectiveSubMode,
      fromUnit.id,
      toUnit.id,
      numericFrom,
      numericTo,
      precision
    );
  };

  const handleDownloadPdf = () => {
    const val = Number.isFinite(numericFrom) ? numericFrom : 1;
    const out = convertNumeric(val, categoryId, fromUnit.id, toUnit.id, effectiveSubMode);
    downloadConversionPdf({
      category: activeCategory,
      subMode: effectiveSubMode,
      fromUnit,
      toUnit,
      inputValue: val,
      outputValue: out,
      precision,
      allUnits: activeUnits,
    });
    showToast('PDF cheat sheet downloaded');
  };

  // Pinning logic
  const currentPinId = `${categoryId}:${effectiveSubMode ?? 'base'}:${fromUnit.id}:${toUnit.id}`;
  const isCurrentPinned = pinnedPairs.some((p) => p.id === currentPinId);

  const handleTogglePin = () => {
    if (isCurrentPinned) {
      setPinnedPairs((prev) => prev.filter((p) => p.id !== currentPinId));
      showToast('Removed from pinned pairs');
    } else {
      const nextPin: PinnedPair = {
        id: currentPinId,
        categoryId,
        subMode: effectiveSubMode,
        fromUnitId: fromUnit.id,
        toUnitId: toUnit.id,
      };
      setPinnedPairs((prev) => [nextPin, ...prev]);
      showToast('Pinned conversion pair');
    }
  };

  const handleLoadSavedPair = (pair: {
    categoryId: CategoryId;
    subMode?: SubModeId;
    fromUnitId: string;
    toUnitId: string;
    fromValue?: string;
  }) => {
    setActiveSeoPage(null);
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }
    setCategoryId(pair.categoryId);
    if (pair.subMode) {
      setSubMode(pair.subMode);
    }
    setFromUnitId(pair.fromUnitId);
    setToUnitId(pair.toUnitId);

    const nextInput = pair.fromValue
      ? pair.fromValue.replace(/,/g, '')
      : fromText || getCategoryById(pair.categoryId).defaultValue;
    setFromText(nextInput);
    setActiveSide('from');

    const num = parseNumericInput(nextInput);
    if (Number.isFinite(num)) {
      const converted = convertNumeric(
        num,
        pair.categoryId,
        pair.fromUnitId,
        pair.toUnitId,
        pair.subMode
      );
      setToText(formatForInput(converted, precision));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formulaText = useMemo(
    () => getFormulaText(categoryId, fromUnit, toUnit),
    [categoryId, fromUnit, toUnit]
  );

  const compoundHeightHelper = useMemo(
    () => getCompoundHeightHelper(numericFrom, categoryId, fromUnit.id, toUnit.id),
    [numericFrom, categoryId, fromUnit.id, toUnit.id]
  );

  const pageH1 = activeSeoPage ? activeSeoPage.h1 : 'Unit Converter';
  const pageSubtitle = activeSeoPage
    ? activeSeoPage.subtitle
    : 'Instant two-way math across nine everyday measurement categories.';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1E242B] dark:bg-[#1B1F24] dark:text-[#E6E8EB] transition-colors duration-150">
      {/* 3-Zone Top Bar */}
      <header className="no-print border-b border-[#E4E2DC] dark:border-[#2E3640] bg-[#FAF9F6]/95 dark:bg-[#1B1F24]/95">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                return;
              }
              e.preventDefault();
              navigateTo('/');
            }}
            className="font-display text-lg font-bold tracking-tight text-[#1E242B] dark:text-[#E6E8EB] whitespace-nowrap shrink-0"
          >
            ClearUnit
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#56606B] dark:text-[#9AA4B2]"
          >
            <a
              href="#converter-workspace"
              className="hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Converter
            </a>
            <a
              href="#reference-table"
              className="hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Reference
            </a>
            <a
              href="#saved-workspace"
              className="hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Saved
            </a>
            <a
              href="#guides"
              className="hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Guides
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] text-xs font-medium text-[#1E242B] dark:text-[#E6E8EB] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4 text-[#2F7A78]" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-[#4FA3A0]" />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Hero Title + Trust Bar */}
        <section className="space-y-2.5">
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1E242B] dark:text-[#E6E8EB]"
            style={{ textWrap: 'balance' }}
          >
            {pageH1}
          </h1>
          <p className="text-xs sm:text-sm font-medium text-[#2F7A78] dark:text-[#4FA3A0]">
            100% Free &bull; Instant Precision Math &bull; Works Privately in Your Browser
          </p>
          <p className="text-sm sm:text-[15px] text-[#56606B] dark:text-[#9AA4B2] max-w-2xl">
            {pageSubtitle}
          </p>
        </section>

        {/* Category Bar (9 Essential Categories) */}
        <section id="converter-workspace" aria-label="Measurement categories" className="space-y-4">
          <div className="flex items-center gap-1.5 p-1.5 rounded-full border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] shadow-xs overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === categoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7A78] dark:focus-visible:ring-[#4FA3A0] ${
                    isActive
                      ? 'bg-[#2F7A78] dark:bg-[#4FA3A0] text-[#FFFFFF] dark:text-[#14181D] shadow-sm'
                      : 'text-[#56606B] dark:text-[#9AA4B2] hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:bg-[#FAF9F6] dark:hover:bg-[#1B1F24]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Converter Toolbar: Sub-mode (if Pressure/Energy), Precision, Pin Pair */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {activeCategory.subModes && (
                <div
                  role="group"
                  aria-label="Pressure or Energy mode"
                  className="inline-flex items-center gap-1 p-1 rounded-full border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] shadow-xs"
                >
                  {activeCategory.subModes.map((mode) => {
                    const active = mode.id === effectiveSubMode;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => handleSelectSubMode(mode.id)}
                        className={`min-h-[36px] px-3.5 py-1 rounded-full text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                          active
                            ? 'bg-[#D9EFE5] dark:bg-[#2F7A78]/40 text-[#1E242B] dark:text-[#E6E8EB] shadow-xs'
                            : 'text-[#56606B] dark:text-[#9AA4B2] hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:bg-[#FAF9F6] dark:hover:bg-[#1B1F24]'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Decimal Precision Control */}
              <div className="inline-flex items-center gap-1 p-1 rounded-full border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] shadow-xs">
                <span className="pl-3 pr-1.5 text-xs font-medium text-[#56606B] dark:text-[#9AA4B2]">
                  Decimals
                </span>
                {(['auto', '2', '4', '6'] as PrecisionMode[]).map((mode) => {
                  const isActive = precision === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => handlePrecisionChange(mode)}
                      className={`min-h-[36px] min-w-[42px] px-3 py-1 rounded-full text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                        isActive
                          ? 'bg-[#2F7A78] dark:bg-[#4FA3A0] text-[#FFFFFF] dark:text-[#14181D] shadow-sm'
                          : 'text-[#56606B] dark:text-[#9AA4B2] hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:bg-[#FAF9F6] dark:hover:bg-[#1B1F24]'
                      }`}
                    >
                      {mode === 'auto' ? 'Auto' : mode}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleTogglePin}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg border text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                isCurrentPinned
                  ? 'border-[#2E8B57]/40 dark:border-[#64C18C]/40 bg-[#D9EFE5] dark:bg-[#1E352D] text-[#1E242B] dark:text-[#E6E8EB]'
                  : 'border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0]'
              }`}
            >
              <Bookmark
                className={`w-4 h-4 ${
                  isCurrentPinned
                    ? 'fill-[#2E8B57] text-[#2E8B57] dark:fill-[#64C18C] dark:text-[#64C18C]'
                    : 'text-[#2F7A78] dark:text-[#4FA3A0]'
                }`}
              />
              <span>{isCurrentPinned ? 'Pinned' : 'Pin Pair'}</span>
            </button>
          </div>

          {/* Bidirectional From / To Converter Cards */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-stretch">
            {/* From Card */}
            <div className="rounded-xl border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="from-value-input"
                  className="text-xs font-medium text-[#56606B] dark:text-[#9AA4B2]"
                >
                  From
                </label>
                <span className="font-mono-tabular text-xs text-[#7A8490] dark:text-[#8B95A3]">
                  {fromUnit.symbol}
                </span>
              </div>

              <input
                id="from-value-input"
                type="text"
                inputMode="decimal"
                value={fromText}
                onChange={(e) => handleFromInputChange(e.target.value)}
                placeholder="0"
                aria-label={`From value in ${fromUnit.name}`}
                className="w-full min-h-[52px] bg-transparent font-mono-tabular text-3xl sm:text-4xl font-semibold text-[#1E242B] dark:text-[#E6E8EB] placeholder:text-[#B0B7C0] dark:placeholder:text-[#4F5965] focus:outline-none border-b border-[#E4E2DC] dark:border-[#2E3640] focus:border-[#2F7A78] dark:focus:border-[#4FA3A0] pb-2 transition-colors"
              />

              <UnitSelector
                label="From"
                units={activeUnits}
                selectedUnitId={fromUnit.id}
                onSelect={handleFromUnitChange}
              />
            </div>

            {/* Centered 1-Click Swap Button */}
            <div className="flex items-center justify-center py-0.5 md:py-0">
              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap From and To units"
                title="Swap units"
                className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] hover:bg-[#D9EFE5]/40 dark:hover:bg-[#2F7A78]/20 text-[#2F7A78] dark:text-[#4FA3A0] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7A78] dark:focus-visible:ring-[#4FA3A0]"
              >
                <ArrowLeftRight className="w-4 h-4 rotate-90 md:rotate-0 transition-transform" />
              </button>
            </div>

            {/* To Card */}
            <div className="rounded-xl border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="to-value-input"
                  className="text-xs font-medium text-[#56606B] dark:text-[#9AA4B2]"
                >
                  To
                </label>
                <span className="font-mono-tabular text-xs text-[#7A8490] dark:text-[#8B95A3]">
                  {toUnit.symbol}
                </span>
              </div>

              <input
                id="to-value-input"
                type="text"
                inputMode="decimal"
                value={toText}
                onChange={(e) => handleToInputChange(e.target.value)}
                placeholder="0"
                aria-label={`To value in ${toUnit.name}`}
                className="w-full min-h-[52px] bg-transparent font-mono-tabular text-3xl sm:text-4xl font-semibold text-[#2F7A78] dark:text-[#4FA3A0] placeholder:text-[#B0B7C0] dark:placeholder:text-[#4F5965] focus:outline-none border-b border-[#E4E2DC] dark:border-[#2E3640] focus:border-[#2F7A78] dark:focus:border-[#4FA3A0] pb-2 transition-colors"
              />

              <UnitSelector
                label="To"
                units={activeUnits}
                selectedUnitId={toUnit.id}
                onSelect={handleToUnitChange}
              />
            </div>
          </div>

          {/* Compound Height Helper (Length: cm/m <-> ft/in) */}
          {compoundHeightHelper && (
            <div className="rounded-xl border border-[#2E8B57]/30 dark:border-[#64C18C]/30 bg-[#D9EFE5]/70 dark:bg-[#1E352D] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#2E8B57] dark:text-[#64C18C]">
                Compound Height Readout
              </span>
              <span className="font-mono-tabular text-sm sm:text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
                {compoundHeightHelper}
              </span>
            </div>
          )}

          {/* Formula Strip & Primary Actions */}
          <div className="rounded-xl border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-[#56606B] dark:text-[#9AA4B2]">
              <span className="font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
                Formula:
              </span>{' '}
              <span>{formulaText}</span>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyActiveResult}
                disabled={!Number.isFinite(numericFrom) || !Number.isFinite(numericTo)}
                className="min-h-[44px] px-4 py-2 rounded-lg bg-[#2F7A78] dark:bg-[#4FA3A0] hover:bg-[#266563] dark:hover:bg-[#3F8E8B] text-[#FFFFFF] dark:text-[#14181D] text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap disabled:opacity-50"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Result</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FAF9F6] dark:bg-[#1B1F24] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] text-[#1E242B] dark:text-[#E6E8EB] text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <FileDown className="w-4 h-4 text-[#2F7A78] dark:text-[#4FA3A0]" />
                <span>Download PDF Sheet</span>
              </button>
            </div>
          </div>
        </section>

        {/* All-at-Once Multi-Unit Grid */}
        <MultiUnitGrid
          categoryId={categoryId}
          subMode={effectiveSubMode}
          units={activeUnits}
          fromUnit={fromUnit}
          numericFromValue={numericFrom}
          precision={precision}
          onCopyText={copyToClipboard}
        />

        {/* Two-column workspace: Quick Reference Table + Saved & Recent */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <QuickReferenceTable
            categoryId={categoryId}
            subMode={effectiveSubMode}
            fromUnit={fromUnit}
            toUnit={toUnit}
            precision={precision}
            onSelectBenchmark={handleLoadBenchmark}
          />

          <FavoritesAndHistory
            pinnedPairs={pinnedPairs}
            history={history}
            onLoadPair={handleLoadSavedPair}
            onRemovePinned={(id) =>
              setPinnedPairs((prev) => prev.filter((p) => p.id !== id))
            }
            onClearHistory={() => {
              setHistory([]);
              showToast('History cleared');
            }}
          />
        </div>

        {/* Reserved Static AdSense Slot (display: none by default, zero CLS, hidden on print) */}
        <AdSenseReserveSlot />

        {/* Below-the-Fold SEO Guide, Tip Cards, FAQs & Internal Linking Footer Directory */}
        <SeoContentSection
          seoPage={activeSeoPage}
          activeSlug={activeSeoPage?.slug ?? null}
          onNavigate={navigateTo}
        />
      </main>

      {/* Non-intrusive Copy / Action Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg border border-[#2E8B57]/35 dark:border-[#64C18C]/35 bg-[#FFFFFF] dark:bg-[#232931] shadow-md flex items-center gap-2 text-sm font-medium text-[#1E242B] dark:text-[#E6E8EB]"
        >
          <Check className="w-4 h-4 text-[#2E8B57] dark:text-[#64C18C]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
