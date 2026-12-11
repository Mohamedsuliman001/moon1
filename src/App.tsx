import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AudioPage } from './components/AudioPage';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroAndOverview } from './components/HeroAndOverview';
import { ImagesGalleryPage } from './components/ImagesGalleryPage';
import { MenuSection } from './components/MenuSection';
import { SweetsSection } from './components/SweetsSection';
import { VideoPage } from './components/VideoPage';
import { MENU_ITEMS, SWEET_ITEMS } from './data/cafeData';
import { TRANSLATIONS, type Language } from './i18n/translations';
import {
  getDirectionForLanguage,
  parsePageFromHash,
  searchHomeMenuAndSweets,
  type PageId,
  type PublicMediaManifest,
} from './utils/cafeLogic';

import { fetchPublicMediaManifest } from './utils/publicMedia';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash) : 'home'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [publicManifest, setPublicManifest] = useState<PublicMediaManifest>({
    images: [],
    audio: [],
    video: [],
  });

  const t = TRANSLATIONS[lang];
  const dir = getDirectionForLanguage(lang);

  useEffect(() => {
    const syncManifest = () => {
      if (document.visibilityState !== 'visible') return;
      void fetchPublicMediaManifest().then((manifest) => {
        setPublicManifest((prev) => {
          if (JSON.stringify(prev) === JSON.stringify(manifest)) {
            return prev;
          }
          return manifest;
        });
      });
    };

    syncManifest();
    const timer = window.setInterval(syncManifest, 3000);
    window.addEventListener('focus', syncManifest);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', syncManifest);
    };
  }, [activePage]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title =
      lang === 'ar'
        ? 'مقهى القمر — قهوة جيدة .. مزاج أفضل'
        : 'Moon Café — Good Coffee .. Better Mood';
  }, [lang, dir]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parsePageFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const searchSummary = useMemo(
    () => searchHomeMenuAndSweets(searchQuery, MENU_ITEMS, SWEET_ITEMS),
    [searchQuery]
  );

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleNavigatePage = (page: PageId) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '#page/home' : `#page/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHomeSection = (sectionId: string) => {
    if (activePage !== 'home') {
      setActivePage('home');
      window.history.pushState(null, '', '#page/home');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      dir={dir}
      className="min-h-screen flex flex-col bg-[#FAF5EE] text-[#2E1A0F] selection:bg-[#3B2314] selection:text-[#FAF5EE]"
    >
      <Header
        lang={lang}
        t={t}
        activePage={activePage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleLanguage={handleToggleLanguage}
        onNavigatePage={handleNavigatePage}
        onNavigateHomeSection={handleNavigateHomeSection}
      />

      {activePage === 'home' && searchQuery.trim().length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="bg-[#EFE3D3] border-b border-[#3B2314]/15"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-xs text-[#2E1A0F]">
            <p>
              {t.search.filteringBy} <strong>“{searchQuery.trim()}”</strong> ·{' '}
              <strong className="tabular-nums">{searchSummary.totalCount}</strong>{' '}
              {searchSummary.totalCount === 1 ? t.search.matchSingular : t.search.matchPlural}
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-2.5 py-1 rounded bg-[#3B2314] text-[#FAF5EE] font-semibold"
            >
              {t.search.resetFilter}
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroAndOverview
              lang={lang}
              t={t}
              publicImageCount={publicManifest.images.length}
              publicAudioCount={publicManifest.audio.length}
              publicVideoCount={publicManifest.video.length}
              onNavigatePage={handleNavigatePage}
              onNavigateHomeSection={handleNavigateHomeSection}
            />
            <MenuSection
              lang={lang}
              t={t}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
            />
            <SweetsSection
              lang={lang}
              t={t}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
            />
            <AboutSection
              lang={lang}
              t={t}
              onNavigatePage={handleNavigatePage}
              onNavigateHomeSection={handleNavigateHomeSection}
            />
            <ContactSection lang={lang} t={t} />
          </>
        )}

        {activePage === 'gallery' && (
          <ImagesGalleryPage
            lang={lang}
            t={t}
            initialFiles={publicManifest.images}
            onNavigatePage={handleNavigatePage}
          />
        )}

        {activePage === 'audio' && (
          <AudioPage
            lang={lang}
            t={t}
            initialFiles={publicManifest.audio}
            onNavigatePage={handleNavigatePage}
          />
        )}

        {activePage === 'video' && (
          <VideoPage
            lang={lang}
            t={t}
            initialFiles={publicManifest.video}
            onNavigatePage={handleNavigatePage}
          />
        )}
      </main>

      <Footer
        lang={lang}
        t={t}
        onNavigatePage={handleNavigatePage}
        onNavigateHomeSection={handleNavigateHomeSection}
      />
    </div>
  );
}
