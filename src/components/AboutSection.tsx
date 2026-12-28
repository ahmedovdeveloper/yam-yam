import { ShieldCheck } from 'lucide-react';
import { BRAND_ASSETS, type LocaleContent } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  content: LocaleContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-[var(--color-hairline)] bg-[var(--color-surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--color-hairline)] bg-white p-4 sm:p-6">
              <ResilientImage
                src={BRAND_ASSETS.productPack}
                alt={content.about.imageAlt}
                fallbackTitle={content.about.title}
                className="h-full w-full object-contain object-center"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[var(--color-brand)]">
                {content.about.kicker}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-[var(--color-ink)]">
                {content.about.title}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
                {content.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--color-hairline)] pt-7">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-ink-soft)]">
                <ShieldCheck className="h-4 w-4 text-[var(--color-brand)]" aria-hidden="true" />
                <span>{content.about.certTitle}</span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {content.about.certItems.map((cert) => (
                  <div key={cert.code} className="space-y-1">
                    <p className="font-mono text-sm font-semibold text-[var(--color-ink)] tabular-nums">
                      {cert.code}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      {cert.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
