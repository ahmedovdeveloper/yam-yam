import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES, type LocaleContent } from '../data/siteData';
import { calculateMacroShares } from '../utils/logic';
import { ResilientImage } from './ResilientImage';

interface NutritionSectionProps {
  content: LocaleContent;
  onOpenIngredientsPage: () => void;
}

export function NutritionSection({ content, onOpenIngredientsPage }: NutritionSectionProps) {
  const protein = content.nutrition.metrics.find((m) => m.key === 'protein')?.value ?? 0;
  const carbs = content.nutrition.metrics.find((m) => m.key === 'carbs')?.value ?? 0;
  const fat = content.nutrition.metrics.find((m) => m.key === 'fat')?.value ?? 0;
  const shares = calculateMacroShares(protein, carbs, fat);

  const legendItems = [
    {
      label: content.nutrition.metrics.find((m) => m.key === 'carbs')?.label ?? 'Carbs',
      pct: shares.carbsPct,
      color: 'bg-[var(--color-saffron)]',
    },
    {
      label: content.nutrition.metrics.find((m) => m.key === 'fat')?.label ?? 'Fats',
      pct: shares.fatPct,
      color: 'bg-[var(--color-brand)]',
    },
    {
      label: content.nutrition.metrics.find((m) => m.key === 'protein')?.label ?? 'Proteins',
      pct: shares.proteinPct,
      color: 'bg-[#e7e5e0]',
    },
  ];

  return (
    <section
      id="composition"
      className="scroll-mt-16 bg-[var(--color-espresso)] py-20 text-[#fafaf7] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[var(--color-saffron)]">
              {content.nutrition.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-white">
              {content.nutrition.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenIngredientsPage}
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[var(--color-saffron)] hover:text-[var(--color-saffron)] whitespace-nowrap shrink-0 sm:self-auto"
          >
            <span>{content.nutrition.viewFullPageCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Ingredients list */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {content.nutrition.ingredientsTitle}
                </h3>
                <span className="text-xs font-medium tracking-wide text-white/60">
                  {content.nutrition.ingredientsNote}
                </span>
              </div>

              <ul className="divide-y divide-white/10">
                {content.nutrition.ingredients.map((item, idx) => (
                  <li
                    key={item.name}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs font-medium text-[var(--color-saffron)] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base font-medium tracking-wide text-white">
                        {item.name}
                      </span>
                    </div>
                    <span className="pl-8 text-xs tracking-wide text-white/60 sm:pl-0 sm:text-right">
                      {item.role}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Flatlay photography */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[var(--color-espresso-elevated)] lg:h-full lg:min-h-[380px]">
              <ResilientImage
                src={SITE_IMAGES.ingredients}
                alt={content.nutrition.imageAlt}
                fallbackTitle={content.nutrition.ingredientsTitle}
                darkSurface
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* 100g Nutritional facts row */}
        <div className="mt-16 border-t border-white/15 pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-2xl font-semibold text-white">
              {content.nutrition.valuesTitle}
            </h3>
            <p className="text-xs tracking-wide text-white/60">
              {content.nutrition.valuesSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {content.nutrition.metrics.map((metric) => (
              <div
                key={metric.key}
                className="border-t border-white/15 pt-5"
                data-testid={`nutrition-${metric.key}`}
              >
                <div className="flex items-baseline gap-1.5 font-mono text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none text-white tabular-nums">
                  <span>{metric.value}</span>
                  <span className="text-base font-normal text-[var(--color-saffron)]">
                    {metric.unit}
                  </span>
                </div>
                <p className="mt-3 text-sm font-medium tracking-wide text-white/75">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Proportional macro bar */}
          <div className="mt-12 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs font-medium tracking-wide text-white/75">
                {content.nutrition.macroSplitLabel}
              </p>
              <p className="text-xs text-white/55">{content.nutrition.kcalShareNote}</p>
            </div>
            <div
              className="flex h-2.5 w-full overflow-hidden rounded-sm bg-white/10"
              role="img"
              aria-label={legendItems.map((i) => `${i.label}: ${i.pct}%`).join(', ')}
            >
              {legendItems.map((item) => (
                <div
                  key={item.label}
                  className={item.color}
                  style={{ width: `${item.pct}%` }}
                />
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-white/75">
              {legendItems.map((item) => (
                <div key={item.label} className="inline-flex items-center gap-2">
                  <span
                    className={`inline-block h-2.5 w-2.5 rounded-xs ${item.color}`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                  <span className="font-mono text-white/60 tabular-nums">{item.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
