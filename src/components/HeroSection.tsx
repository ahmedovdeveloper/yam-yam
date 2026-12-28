import { ArrowRight } from 'lucide-react';
import { LOCALE_ORDER, SITE_IMAGES, type Locale, type LocaleContent } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  content: LocaleContent;
}

export function HeroSection({ locale, onLocaleChange, content }: HeroSectionProps) {
  return (
    <section id="top" className="scroll-mt-16 border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]">
      <div className="mx-auto max-w-7xl px-6 pt-6 pb-10 lg:px-10 lg:pt-8 lg:pb-12">
        {/* Subtle inline locale bar above the editorial split */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-hairline)] pb-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[var(--color-ink-muted)] sm:text-sm">
            <span>{content.tagline}</span>
            <span className="hidden text-[var(--color-ink-soft)] sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-[var(--color-ink-soft)] sm:text-[var(--color-ink-muted)]">
              {content.hero.kicker}
            </span>
          </div>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-1 rounded-md bg-[var(--color-surface-subtle)] p-1"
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
                      ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-column balanced editorial hero split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <h1 className="font-display text-[clamp(2.3rem,4.1vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[var(--color-ink)]">
              {content.hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-muted)] lg:text-lg">
              {content.hero.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href="#cooking"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--color-brand)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#composition"
                className="inline-flex min-h-[44px] items-center border-b border-[var(--color-ink)]/40 py-2 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] whitespace-nowrap shrink-0"
              >
                {content.hero.secondaryCta}
              </a>
            </div>
          </div>

          <figure className="flex flex-col lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[var(--color-surface-subtle)] lg:aspect-[16/10] lg:max-h-[460px]">
              <ResilientImage
                src={SITE_IMAGES.heroBowl}
                alt={content.hero.imageAlt}
                fallbackTitle={content.hero.headline}
                priority
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2.5 text-xs font-medium text-[var(--color-ink-soft)]">
              {content.hero.imageCaption}
            </figcaption>
          </figure>
        </div>

        {/* Full-width 3-pillar horizontal strip beneath hero split */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--color-hairline)] border-t border-[var(--color-hairline)] pt-7 md:grid-cols-3 md:divide-x md:divide-y-0 md:pt-8">
          {content.pillars.map((pillar, index) => (
            <div
              key={pillar.number}
              className={`flex flex-col gap-2 py-5 md:py-0 ${
                index === 0 ? 'md:pr-8' : index === 1 ? 'md:px-8' : 'md:pl-8'
              }`}
            >
              <span className="font-mono text-xs font-medium text-[var(--color-brand)] tabular-nums">
                {pillar.number}.
              </span>
              <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                {pillar.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
