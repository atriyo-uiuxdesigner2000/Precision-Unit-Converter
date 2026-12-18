import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import {
  HOME_SEO_CONFIG,
  SEO_CONVERSIONS,
  SEO_GROUPS,
  SeoConversionPage,
} from '../data/seoConversions';

interface SeoContentSectionProps {
  seoPage: SeoConversionPage | null;
  activeSlug: string | null;
  onNavigate: (path: string) => void;
}

export function SeoContentSection({
  seoPage,
  activeSlug,
  onNavigate,
}: SeoContentSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const guideIntro = seoPage ? seoPage.guideIntro : HOME_SEO_CONFIG.guideIntro;
  const guideBullets = seoPage ? seoPage.guideBullets : HOME_SEO_CONFIG.guideBullets;
  const tipCards = seoPage ? seoPage.tipCards : HOME_SEO_CONFIG.tipCards;
  const faqs = seoPage ? seoPage.faqs : HOME_SEO_CONFIG.faqs;

  const handleDirectoryClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div id="guides" className="space-y-12 pt-4">
      {/* Concise Guide Section */}
      <section aria-labelledby="guide-heading" className="space-y-6">
        <div className="space-y-3 max-w-3xl">
          <h2
            id="guide-heading"
            className="text-xl font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
          >
            {seoPage ? `How to Convert ${seoPage.linkLabel}` : 'Precision Conversion Guide'}
          </h2>
          <p className="text-[15px] leading-relaxed text-[#56606B] dark:text-[#9AA4B2]">
            {guideIntro}
          </p>
        </div>

        <ul className="space-y-2.5 max-w-3xl text-sm leading-relaxed text-[#1E242B] dark:text-[#E6E8EB]">
          {guideBullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2F7A78] dark:bg-[#4FA3A0] shrink-0"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* 4 Compact Tip Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {tipCards.map((card, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
                {card.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#56606B] dark:text-[#9AA4B2]">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Clean Accordion FAQs */}
      <section aria-labelledby="faq-heading" className="space-y-4">
        <h2
          id="faq-heading"
          className="text-xl font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
        >
          Frequently Asked Questions
        </h2>

        <div className="rounded-xl border border-[#E4E2DC] dark:border-[#2E3640] bg-[#FFFFFF] dark:bg-[#232931] divide-y divide-[#E4E2DC] dark:divide-[#2E3640] overflow-hidden">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full min-h-[48px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6] dark:hover:bg-[#1B1F24]/60 transition-colors"
                >
                  <span className="text-sm font-medium text-[#1E242B] dark:text-[#E6E8EB]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#56606B] dark:text-[#9AA4B2] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 text-sm leading-relaxed text-[#56606B] dark:text-[#9AA4B2]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Internal Linking Footer Directory */}
      <footer className="pt-8 border-t border-[#E4E2DC] dark:border-[#2E3640] space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
            Popular Unit Conversions Directory
          </h2>
          <a
            href="/"
            onClick={(e) => handleDirectoryClick(e, '/')}
            className="text-xs font-medium text-[#2F7A78] dark:text-[#4FA3A0] hover:underline"
          >
            All Categories Home
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {SEO_GROUPS.map((groupName) => {
            const pages = SEO_CONVERSIONS.filter((p) => p.group === groupName);
            return (
              <div key={groupName} className="space-y-2.5">
                <h3 className="text-xs font-semibold text-[#56606B] dark:text-[#9AA4B2]">
                  {groupName}
                </h3>
                <ul className="space-y-1.5">
                  {pages.map((page) => {
                    const isActive = activeSlug === page.slug;
                    const path = `/convert/${page.slug}`;
                    return (
                      <li key={page.slug}>
                        <a
                          href={path}
                          onClick={(e) => handleDirectoryClick(e, path)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`inline-flex items-center min-h-[36px] text-sm transition-colors hover:underline ${
                            isActive
                              ? 'font-semibold text-[#2F7A78] dark:text-[#4FA3A0]'
                              : 'text-[#1E242B] dark:text-[#E6E8EB] hover:text-[#2F7A78] dark:hover:text-[#4FA3A0]'
                          }`}
                        >
                          {page.linkLabel}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-[#E4E2DC]/70 dark:border-[#2E3640]/80 flex flex-wrap items-center justify-between gap-2 text-xs text-[#56606B] dark:text-[#9AA4B2]">
          <span>ClearUnit &middot; Precision browser-based measurements</span>
          <span>Zero tracking &middot; SI base unit accuracy</span>
        </div>
      </footer>
    </div>
  );
}
