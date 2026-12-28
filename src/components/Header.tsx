import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, type LocaleContent } from '../data/siteData';

export type ActivePage = 'home' | 'ingredients';

interface HeaderProps {
  content: LocaleContent;
  activePage: ActivePage;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateIngredients: () => void;
}

export function Header({
  content,
  activePage,
  onNavigateHome,
  onNavigateIngredients,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    href: string;
    isPage?: boolean;
    active?: boolean;
  }[] = [
    { id: 'about', label: content.nav.about, href: '#about' },
    { id: 'process', label: content.nav.process, href: '#process' },
    {
      id: 'ingredients',
      label: content.nav.composition,
      href: '#/ingredients',
      isPage: true,
      active: activePage === 'ingredients',
    },
    { id: 'cooking', label: content.nav.cooking, href: '#cooking' },
    { id: 'contact', label: content.nav.contact, href: '#contact' },
  ];

  const handleItemClick = (item: (typeof navItems)[number]) => {
    setMenuOpen(false);
    if (item.isPage) {
      onNavigateIngredients();
    } else {
      onNavigateHome(item.id);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Official uploaded YAM YAM logo */}
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            setMenuOpen(false);
            onNavigateHome('top');
          }}
          aria-label="YAM YAM — Haqiqiy sharqona ta'm"
          className="inline-flex shrink-0 items-center whitespace-nowrap focus-visible:rounded"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt="YAM YAM"
            className="h-12 w-auto object-contain"
          />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              onClick={(event) => {
                event.preventDefault();
                handleItemClick(item);
              }}
              className={`border-b-2 py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                item.active
                  ? 'border-[var(--color-brand)] text-[var(--color-ink)] font-semibold'
                  : 'border-transparent text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile menu trigger on narrow viewports) */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);
              onNavigateHome('contact');
            }}
            className="hidden rounded-md bg-[var(--color-brand)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            {content.nav.cta}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-hairline)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-subtle)] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--color-hairline)] bg-[var(--color-surface)] px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[var(--color-hairline)]">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  handleItemClick(item);
                }}
                className={`py-3 text-base font-medium transition-colors ${
                  item.active
                    ? 'font-semibold text-[var(--color-brand)]'
                    : 'text-[var(--color-ink)] hover:text-[var(--color-brand)]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);
              onNavigateHome('contact');
            }}
            className="mt-4 flex w-full items-center justify-center rounded-md bg-[var(--color-brand)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)]"
          >
            {content.nav.cta}
          </a>
        </nav>
      )}
    </header>
  );
}
