import { useCallback, useEffect, useState } from 'react';
import { SITE_DATA, type Locale } from './data/siteData';
import { Header, type ActivePage } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { StoryProcessSection } from './components/StoryProcessSection';
import { NutritionSection } from './components/NutritionSection';
import { CookingGuideSection } from './components/CookingGuideSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { IngredientsPage } from './components/IngredientsPage';

const LOCALE_STORAGE_KEY = 'yamyam_locale';

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'ru' || saved === 'uz' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'ru';
}

function getPageFromHash(): ActivePage {
  return window.location.hash === '#/ingredients' ? 'ingredients' : 'home';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    typeof window !== 'undefined' ? getPageFromHash() : 'home'
  );
  const content = SITE_DATA[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigateIngredients = useCallback(() => {
    setActivePage('ingredients');
    if (window.location.hash !== '#/ingredients') {
      window.location.hash = '#/ingredients';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback((sectionId?: string) => {
    setActivePage('home');
    if (window.location.hash === '#/ingredients') {
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#top');
    }
    requestAnimationFrame(() => {
      if (!sectionId || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Header
        content={content}
        activePage={activePage}
        onNavigateHome={handleNavigateHome}
        onNavigateIngredients={handleNavigateIngredients}
      />

      <main>
        {activePage === 'ingredients' ? (
          <IngredientsPage
            locale={locale}
            onLocaleChange={setLocale}
            content={content}
            onNavigateHome={handleNavigateHome}
          />
        ) : (
          <>
            <HeroSection locale={locale} onLocaleChange={setLocale} content={content} />
            <AboutSection content={content} />
            <StoryProcessSection content={content} />
            <NutritionSection
              content={content}
              onOpenIngredientsPage={handleNavigateIngredients}
            />
            <CookingGuideSection content={content} />
          </>
        )}

        <ContactFooterSection
          locale={locale}
          onLocaleChange={setLocale}
          content={content}
          showContactSection={activePage === 'home'}
          onNavigateHome={handleNavigateHome}
          onNavigateIngredients={handleNavigateIngredients}
        />
      </main>
    </div>
  );
}
