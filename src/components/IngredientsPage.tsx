import { useState } from 'react';
import { ArrowLeft, PlayCircle } from 'lucide-react';
import {
  BRAND_ASSETS,
  LOCALE_ORDER,
  SITE_IMAGES,
  type IngredientDetail,
  type Locale,
  type LocaleContent,
} from '../data/siteData';
import { calculateMacroShares, scaleNutritionValue } from '../utils/logic';
import { ResilientImage } from './ResilientImage';

interface IngredientsPageProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  content: LocaleContent;
  onNavigateHome: (sectionId?: string) => void;
}

function IngredientEmblem({ id }: { id: IngredientDetail['id'] }) {
  const stroke = 'currentColor';
  switch (id) {
    case 'flour':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 text-[var(--color-ink)]" fill="none" aria-hidden="true">
          <path d="M12 46c4-14 14-24 20-24s16 10 20 24H12Z" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M32 10v12M24 14l4 8M40 14l-4 8" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="24" cy="36" r="1.5" fill={stroke} />
          <circle cx="32" cy="32" r="1.5" fill={stroke} />
          <circle cx="40" cy="38" r="1.5" fill={stroke} />
        </svg>
      );
    case 'salt':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 text-[var(--color-ink)]" fill="none" aria-hidden="true">
          <polygon points="32,12 46,24 41,42 23,42 18,24" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
          <polygon points="18,44 26,40 31,50 20,52" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="46,44 38,40 34,50 44,52" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'potassium':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 text-[var(--color-ink)]" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="18" stroke={stroke} strokeWidth="1.75" />
          <path d="M26 23v18M26 32l10-9M29 29l8 12" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'guar':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#2d6a4f]" fill="none" aria-hidden="true">
          <path d="M16 44C18 24 30 14 48 16C46 34 34 46 16 44Z" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M18 42L44 20" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="26" cy="35" r="2.2" fill={stroke} />
          <circle cx="33" cy="29" r="2.2" fill={stroke} />
          <circle cx="40" cy="23" r="2" fill={stroke} />
        </svg>
      );
    case 'soda':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 text-[var(--color-ink)]" fill="none" aria-hidden="true">
          <path d="M14 46c3-13 11-22 18-22s15 9 18 22H14Z" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
          <circle cx="22" cy="18" r="2.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="34" cy="14" r="3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="43" cy="21" r="2" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'riboflavin':
      return (
        <div
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-md bg-[var(--color-saffron)]/20 font-display text-2xl font-bold text-[#8a5a00]"
        >
          B<sub className="ml-0.5 text-sm font-semibold">2</sub>
        </div>
      );
  }
}

export function IngredientsPage({
  locale,
  onLocaleChange,
  content,
  onNavigateHome,
}: IngredientsPageProps) {
  const [grams, setGrams] = useState<number>(100);

  const proteinBase = content.nutrition.metrics.find((m) => m.key === 'protein')?.value ?? 0;
  const carbsBase = content.nutrition.metrics.find((m) => m.key === 'carbs')?.value ?? 0;
  const fatBase = content.nutrition.metrics.find((m) => m.key === 'fat')?.value ?? 0;
  const shares = calculateMacroShares(proteinBase, carbsBase, fatBase);

  const pageData = content.ingredientsPage;

  return (
    <div className="bg-[var(--color-canvas)]">
      {/* Page Header Band */}
      <section className="border-b border-[var(--color-hairline)] bg-[var(--color-espresso)] py-14 text-[#fafaf7] lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
            <button
              type="button"
              onClick={() => onNavigateHome('top')}
              className="inline-flex min-h-[38px] items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{pageData.backLabel}</span>
            </button>

            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center gap-1 rounded-md bg-white/10 p-1"
            >
              {LOCALE_ORDER.map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLocaleChange(code)}
                    aria-pressed={active}
                    className={`min-h-[32px] rounded px-3 text-xs font-semibold uppercase tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[var(--color-ink)]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold tracking-wide text-[var(--color-saffron)]">
                {pageData.kicker}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-white">
                {pageData.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 lg:text-lg">
                {pageData.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[var(--color-espresso-elevated)]">
                <ResilientImage
                  src={SITE_IMAGES.ingredients}
                  alt={content.nutrition.imageAlt}
                  fallbackTitle={pageData.title}
                  darkSurface
                  priority
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3x2 Ingredients Gallery */}
      <section className="border-b border-[var(--color-hairline)] bg-[var(--color-surface)] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {pageData.cards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col gap-4 border-t border-[var(--color-hairline)] pt-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <IngredientEmblem id={card.id} />
                  <span className="font-mono text-xs font-medium text-[var(--color-brand)] tabular-nums">
                    {card.symbol}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold leading-snug text-[var(--color-ink)]">
                    {card.name}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[var(--color-ink-soft)]">
                    {card.role}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {card.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Saffron-Gold Nutritional Value Table with Interactive Portion Switcher */}
      <section className="border-b border-[var(--color-hairline)] bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="overflow-hidden rounded-lg border border-[#d6b47c]/50 bg-[#f6e3be] text-[var(--color-ink)]">
            <div className="flex flex-col justify-between gap-5 border-b border-[var(--color-ink)]/12 bg-[var(--color-espresso)] px-6 py-6 text-white sm:flex-row sm:items-center sm:px-10">
              <div>
                <h2 className="font-display text-2xl font-semibold text-white">
                  {pageData.nutritionTitle}
                </h2>
                <p className="mt-1 text-xs text-white/70">{pageData.nutritionNote}</p>
              </div>

              <div
                role="group"
                aria-label={pageData.portionLabel}
                className="inline-flex items-center gap-1 self-start rounded-md bg-white/10 p-1 sm:self-auto"
              >
                {pageData.portions.map((portion) => {
                  const active = grams === portion.grams;
                  return (
                    <button
                      key={portion.grams}
                      type="button"
                      onClick={() => setGrams(portion.grams)}
                      aria-pressed={active}
                      className={`min-h-[36px] rounded px-3.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#f6e3be] text-[var(--color-ink)]'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {portion.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 px-6 py-10 sm:px-10 lg:grid-cols-4">
              {content.nutrition.metrics.map((metric) => {
                const scaled = scaleNutritionValue(metric.value, grams);
                return (
                  <div key={metric.key} data-testid={`page-nutrition-${metric.key}`}>
                    <div className="flex items-baseline gap-1.5 font-mono text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-none text-[#2f1d0d] tabular-nums">
                      <span>{scaled}</span>
                      <span className="text-base font-medium text-[#7c3e10]">{metric.unit}</span>
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-[#472b14]">{metric.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-[var(--color-ink)]/12 px-6 py-5 sm:px-10">
              <div
                className="flex h-2.5 w-full overflow-hidden rounded-sm bg-[#2f1d0d]/10"
                role="img"
                aria-label={`${shares.carbsPct}% / ${shares.fatPct}% / ${shares.proteinPct}%`}
              >
                <div className="bg-[#9f5c00]" style={{ width: `${shares.carbsPct}%` }} />
                <div className="bg-[var(--color-brand)]" style={{ width: `${shares.fatPct}%` }} />
                <div className="bg-[#2f1d0d]" style={{ width: `${shares.proteinPct}%` }} />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#472b14]/85">
                {pageData.originalFactsNote}
              </p>
            </div>
          </div>

          {/* Product Pack + Commercial Video link row */}
          <div className="mt-14 grid grid-cols-1 items-center gap-10 border-t border-[var(--color-hairline)] pt-12 lg:grid-cols-12">
            <div className="flex items-center justify-center rounded-lg border border-[var(--color-hairline)] bg-white p-6 lg:col-span-5">
              <img
                src={BRAND_ASSETS.productPack}
                alt={content.about.imageAlt}
                className="max-h-56 w-auto object-contain"
              />
            </div>

            <div className="space-y-4 lg:col-span-7">
              <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)] lg:text-3xl">
                {pageData.videoCtaTitle}
              </h3>
              <p className="max-w-xl text-base leading-relaxed text-[var(--color-ink-muted)]">
                {pageData.videoCtaBody}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome('cooking')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[var(--color-brand)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)] whitespace-nowrap"
                >
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{content.cooking.videoTitle}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateHome('top')}
                  className="inline-flex min-h-[46px] items-center rounded-md border border-[var(--color-hairline)] bg-[var(--color-surface)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-subtle)] whitespace-nowrap"
                >
                  {pageData.backLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
