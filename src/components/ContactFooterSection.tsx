import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Globe, Mail, MapPin, Phone, Trash2 } from 'lucide-react';
import { BRAND_ASSETS, LOCALE_ORDER, type Locale, type LocaleContent } from '../data/siteData';
import {
  hasValidationErrors,
  parseSavedInquiries,
  validateInquiry,
  type InquiryRecord,
  type InquiryValidationErrors,
} from '../utils/logic';

const INQUIRIES_STORAGE_KEY = 'yamyam_saved_inquiries_v1';

interface ContactFooterSectionProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  content: LocaleContent;
  showContactSection?: boolean;
  onNavigateHome?: (sectionId?: string) => void;
  onNavigateIngredients?: () => void;
}

export function ContactFooterSection({
  locale,
  onLocaleChange,
  content,
  showContactSection = true,
  onNavigateHome,
  onNavigateIngredients,
}: ContactFooterSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);
  const [history, setHistory] = useState<InquiryRecord[]>(() => {
    try {
      return parseSavedInquiries(window.localStorage.getItem(INQUIRIES_STORAGE_KEY));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [history]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiry({ name, phone, message }, content.contact.errors);
    setErrors(validation);

    if (hasValidationErrors(validation)) {
      return;
    }

    const record: InquiryRecord = {
      id: `${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
      locale,
    };

    setHistory((prev) => [record, ...prev].slice(0, 5));
    setSubmittedRecord(record);
    setName('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  const handleClearHistory = () => {
    setHistory([]);
    setSubmittedRecord(null);
  };

  return (
    <>
      {showContactSection && (
      <section id="contact" className="scroll-mt-16 bg-[var(--color-canvas)] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Company details from ofab.uz */}
            <div className="flex flex-col justify-between gap-10 lg:col-span-5">
              <div>
                <p className="text-sm font-semibold text-[var(--color-brand)]">
                  {content.contact.kicker}
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-[var(--color-ink)]">
                  {content.contact.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
                  {content.contact.subtitle}
                </p>
              </div>

              <div className="space-y-6 border-t border-[var(--color-hairline)] pt-8">
                <p className="text-sm font-bold tracking-wide text-[var(--color-ink)]">
                  {content.contact.companyName}
                </p>

                <dl className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[var(--color-ink-soft)]">
                        {content.contact.addressLabel}
                      </dt>
                      <dd className="mt-0.5 leading-relaxed text-[var(--color-ink)]">
                        {content.contact.address}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[var(--color-ink-soft)]">
                        {content.contact.phoneLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={content.contact.phoneHref}
                          className="font-mono text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-brand)] tabular-nums"
                        >
                          {content.contact.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[var(--color-ink-soft)]">
                        {content.contact.emailLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${content.contact.email}`}
                          className="text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-brand)]"
                        >
                          {content.contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[var(--color-ink-soft)]">
                        {content.contact.websiteLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href="https://ofab.uz/"
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-brand)]"
                        >
                          {content.contact.website}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            {/* Validated Contact Form + Persisted Recent Inquiries */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 sm:p-10">
                <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                  {content.contact.formTitle}
                </h3>

                {submittedRecord ? (
                  <div role="status" className="mt-6 space-y-5">
                    <div className="flex items-start gap-3 border-t border-[var(--color-hairline)] pt-6">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand)]"
                        aria-hidden="true"
                      />
                      <div className="space-y-1.5">
                        <p className="text-base font-semibold text-[var(--color-ink)]">
                          {content.contact.successTitle}
                        </p>
                        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                          {content.contact.successBody}
                        </p>
                        <p className="pt-2 text-xs text-[var(--color-ink-soft)]">
                          <span>{submittedRecord.name}</span>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{submittedRecord.phone}</span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-subtle)]"
                    >
                      {content.contact.sendAnotherLabel}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[var(--color-ink)]"
                        >
                          {content.contact.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder={content.contact.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className={`mt-2 w-full rounded-md border bg-[var(--color-canvas)] px-4 py-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-soft)] transition-colors focus:border-[var(--color-brand)] focus:outline-none ${
                            errors.name ? 'border-[var(--color-brand)]' : 'border-[var(--color-hairline)]'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[var(--color-brand)]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-medium text-[var(--color-ink)]"
                        >
                          {content.contact.phoneInputLabel}
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          placeholder={content.contact.phonePlaceholder}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                          className={`mt-2 w-full rounded-md border bg-[var(--color-canvas)] px-4 py-3 font-mono text-sm text-[var(--color-ink)] placeholder:font-sans placeholder:text-[var(--color-ink-soft)] transition-colors focus:border-[var(--color-brand)] focus:outline-none tabular-nums ${
                            errors.phone ? 'border-[var(--color-brand)]' : 'border-[var(--color-hairline)]'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="contact-phone-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[var(--color-brand)]"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[var(--color-ink)]"
                      >
                        {content.contact.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder={content.contact.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        className={`mt-2 w-full resize-y rounded-md border bg-[var(--color-canvas)] px-4 py-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-soft)] transition-colors focus:border-[var(--color-brand)] focus:outline-none ${
                          errors.message ? 'border-[var(--color-brand)]' : 'border-[var(--color-hairline)]'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--color-brand)]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[var(--color-brand)] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)]"
                    >
                      {content.contact.submitLabel}
                    </button>
                  </form>
                )}

                {history.length > 0 && (
                  <div className="mt-8 border-t border-[var(--color-hairline)] pt-6">
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="text-xs font-semibold text-[var(--color-ink-soft)]">
                        {content.contact.savedHistoryTitle} ({history.length})
                      </h4>
                      <button
                        type="button"
                        onClick={handleClearHistory}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-brand)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{content.contact.clearHistoryLabel}</span>
                      </button>
                    </div>
                    <ul className="mt-3 divide-y divide-[var(--color-hairline)]">
                      {history.map((item) => (
                        <li key={item.id} className="py-3 text-sm">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-semibold text-[var(--color-ink)]">{item.name}</span>
                            <span className="font-mono text-xs text-[var(--color-ink-soft)] tabular-nums">
                              {item.phone}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                            {item.message}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      <footer className="border-t border-[var(--color-hairline)] bg-[var(--color-surface)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="space-y-2">
            <a
              href="#top"
              onClick={(event) => {
                if (onNavigateHome) {
                  event.preventDefault();
                  onNavigateHome('top');
                }
              }}
              aria-label="YAM YAM"
              className="inline-flex items-center"
            >
              <img
                src={BRAND_ASSETS.logo}
                alt="YAM YAM"
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="text-xs text-[var(--color-ink-soft)]">{content.footer.copyright}</p>
            <p className="text-xs text-[var(--color-ink-soft)]">{content.footer.originalNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[var(--color-ink-muted)]">
            <a
              href="#about"
              onClick={(event) => {
                if (onNavigateHome) {
                  event.preventDefault();
                  onNavigateHome('about');
                }
              }}
              className="hover:text-[var(--color-ink)] whitespace-nowrap"
            >
              {content.nav.about}
            </a>
            <a
              href="#process"
              onClick={(event) => {
                if (onNavigateHome) {
                  event.preventDefault();
                  onNavigateHome('process');
                }
              }}
              className="hover:text-[var(--color-ink)] whitespace-nowrap"
            >
              {content.nav.process}
            </a>
            <a
              href="#/ingredients"
              onClick={(event) => {
                if (onNavigateIngredients) {
                  event.preventDefault();
                  onNavigateIngredients();
                }
              }}
              className="hover:text-[var(--color-ink)] whitespace-nowrap"
            >
              {content.nav.composition}
            </a>
            <a
              href="#cooking"
              onClick={(event) => {
                if (onNavigateHome) {
                  event.preventDefault();
                  onNavigateHome('cooking');
                }
              }}
              className="hover:text-[var(--color-ink)] whitespace-nowrap"
            >
              {content.nav.cooking}
            </a>
            <span className="text-[var(--color-hairline)]" aria-hidden="true">
              |
            </span>
            <div className="inline-flex items-center gap-2">
              {LOCALE_ORDER.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  className={`uppercase transition-colors ${
                    locale === code
                      ? 'font-bold text-[var(--color-brand)]'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
