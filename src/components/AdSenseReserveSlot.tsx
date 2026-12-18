/**
 * Reserved Google AdSense Banner Slot
 *
 * Placement: Safely positioned far below the converter, Multi-Unit Grid,
 * Quick Reference Table, and Saved/Recent workspace, and above the
 * Below-the-Fold SEO Guide & FAQ section.
 *
 * Fixed height (min-height: 90px desktop, 100px mobile) guarantees zero CLS.
 * Hidden by default (display: none) and hidden 100% in @media print.
 *
 * HOW TO ENABLE AFTER ADSENSE APPROVAL:
 * 1. Paste your Google AdSense <ins class="adsbygoogle" ...> snippet inside this container.
 * 2. Change `display: 'none'` below (and in src/index.css `.adsense-slot`) to `display: 'flex'`.
 * 3. Add your AdSense <script async src="https://pagead2.googlesyndication.com/..."> to index.html.
 */
export function AdSenseReserveSlot() {
  return (
    <div
      id="adsense-reserve-slot"
      aria-hidden="true"
      className="adsense-slot no-print w-full items-center justify-center rounded-xl border border-dashed border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF]/60 dark:bg-[#232931]/60 my-2"
      style={{ display: 'none' }}
    >
      {/* Paste approved Google AdSense responsive <ins class="adsbygoogle"> unit here */}
    </div>
  );
}
