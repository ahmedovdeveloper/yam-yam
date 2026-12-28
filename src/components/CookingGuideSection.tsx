import { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw } from 'lucide-react';
import { BRAND_ASSETS, SITE_IMAGES, type LocaleContent } from '../data/siteData';
import { calculateTimerProgress, formatTimerSeconds } from '../utils/logic';

interface CookingGuideSectionProps {
  content: LocaleContent;
}

export function CookingGuideSection({ content }: CookingGuideSectionProps) {
  const defaultPreset = content.cooking.presets[1] ?? content.cooking.presets[0];
  const [selectedPresetId, setSelectedPresetId] = useState<string>(defaultPreset.id);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(defaultPreset.minutes * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const activePreset =
    content.cooking.presets.find((preset) => preset.id === selectedPresetId) ?? defaultPreset;
  const totalSeconds = activePreset.minutes * 60;
  const isFinished = remainingSeconds === 0;
  const progressPct = calculateTimerProgress(remainingSeconds, totalSeconds);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  const handleSelectPreset = (presetId: string, minutes: number) => {
    setSelectedPresetId(presetId);
    setIsRunning(false);
    setRemainingSeconds(minutes * 60);
  };

  const handleToggleRun = () => {
    if (isFinished) {
      setRemainingSeconds(totalSeconds);
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setRemainingSeconds(totalSeconds);
  };

  return (
    <section
      id="cooking"
      className="scroll-mt-16 border-b border-[var(--color-hairline)] bg-[var(--color-surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Official YAM YAM commercial video */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-[var(--color-brand)]">
                {content.cooking.kicker}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-[var(--color-ink)]">
                {content.cooking.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-ink-muted)]">
                {content.cooking.description}
              </p>
            </div>

            <figure className="space-y-2.5">
              <div className="overflow-hidden rounded-lg border border-[var(--color-hairline)] bg-[#14110f]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={SITE_IMAGES.cookingPrep}
                  aria-label={content.cooking.videoTitle}
                  className="aspect-video w-full bg-[#14110f] object-cover"
                >
                  <source src={BRAND_ASSETS.commercialVideo} type="video/webm" />
                  {content.cooking.videoTitle}
                </video>
              </div>
              <figcaption className="text-xs font-medium text-[var(--color-ink-soft)]">
                {content.cooking.videoCaption}
              </figcaption>
            </figure>
          </div>

          {/* Interactive boil timer */}
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                {content.cooking.timerTitle}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                {content.cooking.timerSubtitle}
              </p>

              <div
                role="group"
                aria-label={content.cooking.timerSubtitle}
                className="mt-6 grid grid-cols-3 gap-1 rounded-lg bg-[var(--color-surface-subtle)] p-1"
              >
                {content.cooking.presets.map((preset) => {
                  const active = preset.id === activePreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset.id, preset.minutes)}
                      aria-pressed={active}
                      className={`min-h-[42px] rounded-md px-2 py-2 text-center transition-colors duration-150 ${
                        active
                          ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                          : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      <span className="block font-mono text-sm font-semibold tabular-nums">
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-center text-xs font-medium text-[var(--color-ink-soft)]">
                {activePreset.texture}
              </p>
            </div>

            <div className="my-4 text-center">
              <div
                data-testid="boil-timer-display"
                aria-live="off"
                className="font-mono text-[clamp(3.2rem,5.2vw,4.5rem)] font-medium leading-none tracking-tight text-[var(--color-ink)] tabular-nums"
              >
                {formatTimerSeconds(remainingSeconds)}
              </div>

              <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-hairline)]">
                <div
                  className="h-full bg-[var(--color-brand)] transition-transform duration-300 ease-out"
                  style={{
                    transform: `scaleX(${progressPct / 100})`,
                    transformOrigin: 'left center',
                  }}
                />
              </div>

              {isFinished ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2 rounded-md border border-[var(--color-hairline)] bg-[var(--color-surface)] p-3 text-left text-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">
                      {content.cooking.doneTitle}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {content.cooking.doneDetail}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-xs leading-relaxed text-[var(--color-ink-soft)]">
                  {content.cooking.doneDetail}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleToggleRun}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[var(--color-brand)] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)] whitespace-nowrap"
              >
                {isRunning ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>{content.cooking.pauseLabel}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>{content.cooking.startLabel}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[var(--color-hairline)] bg-[var(--color-surface)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-surface-subtle)] whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{content.cooking.resetLabel}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 preparation steps */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[var(--color-hairline)] pt-10 md:grid-cols-3">
          {content.cooking.steps.map((step) => (
            <div key={step.number} className="space-y-2">
              <span className="font-mono text-xs font-semibold text-[var(--color-brand)] tabular-nums">
                {step.number}.
              </span>
              <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
