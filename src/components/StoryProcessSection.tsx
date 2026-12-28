import { useState } from 'react';
import { SITE_IMAGES, type LocaleContent } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface StoryProcessSectionProps {
  content: LocaleContent;
}

export function StoryProcessSection({ content }: StoryProcessSectionProps) {
  const [activeSlideId, setActiveSlideId] = useState<string>(content.story.slides[0].id);

  const currentSlide =
    content.story.slides.find((slide) => slide.id === activeSlideId) || content.story.slides[0];

  return (
    <section id="process" className="scroll-mt-16 border-b border-[var(--color-hairline)] bg-[var(--color-canvas)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header + interactive story tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-hairline)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--color-brand)]">
              {content.story.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-[var(--color-ink)]">
              {content.story.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={content.story.kicker}
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--color-surface-subtle)] p-1 self-start lg:self-auto"
          >
            {content.story.slides.map((slide) => {
              const selected = slide.id === currentSlide.id;
              return (
                <button
                  key={slide.id}
                  role="tab"
                  type="button"
                  id={`story-tab-${slide.id}`}
                  aria-selected={selected}
                  aria-controls={`story-panel-${slide.id}`}
                  onClick={() => setActiveSlideId(slide.id)}
                  className={`min-h-[38px] rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm ${
                    selected
                      ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {slide.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active story panel */}
        <div
          role="tabpanel"
          id={`story-panel-${currentSlide.id}`}
          aria-labelledby={`story-tab-${currentSlide.id}`}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold leading-snug text-[var(--color-ink)] lg:text-3xl">
              {currentSlide.title}
            </h3>
            <p className="mt-5 text-sm font-medium leading-relaxed text-[var(--color-brand)]">
              {currentSlide.highlight}
            </p>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[var(--color-ink-muted)] lg:col-span-7">
            {currentSlide.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Full-width manufacturing photo + 5-step process grid */}
        <div className="mt-16 overflow-hidden rounded-lg bg-[var(--color-surface-subtle)]">
          <div className="aspect-[16/9] w-full max-h-[460px]">
            <ResilientImage
              src={SITE_IMAGES.manufacturing}
              alt={content.story.processImageAlt}
              fallbackTitle={content.story.processTitle}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-6">
            <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
              {content.story.processTitle}
            </h3>
            <p className="text-sm text-[var(--color-ink-soft)]">{content.story.processSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 gap-8 border-t border-[var(--color-hairline)] pt-8 sm:grid-cols-2 lg:grid-cols-5">
            {content.story.steps.map((step) => (
              <div key={step.number} className="space-y-2">
                <span className="font-mono text-xs font-semibold text-[var(--color-brand)] tabular-nums">
                  {step.number}.
                </span>
                <h4 className="text-base font-semibold text-[var(--color-ink)]">{step.title}</h4>
                <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
