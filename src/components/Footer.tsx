import { ArrowUp } from 'lucide-react';
import type { Language, Translations } from '../i18n/translations';
import type { PageId } from '../utils/cafeLogic';

interface FooterProps {
  lang: Language;
  t: Translations;
  onNavigatePage: (page: PageId) => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

export function Footer({
  lang,
  t,
  onNavigatePage,
  onNavigateHomeSection,
}: FooterProps) {
  const year = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2E1A0F] text-[#FAF5EE] border-t border-[#5C3A21]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#FFFDF9]">{t.brandName}</h2>
            <p className="text-xs text-[#E5D3BC]/85 mt-0.5">{t.footer.tagline}</p>
          </div>

          <nav
            aria-label={lang === 'ar' ? 'روابط التذييل' : 'Footer Links'}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#EFE3D3]/90"
          >
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="hover:text-[#FFFDF9] hover:underline underline-offset-4"
            >
              {t.pages.home}
            </button>
            <button
              type="button"
              onClick={() => onNavigateHomeSection('menu')}
              className="hover:text-[#FFFDF9] hover:underline underline-offset-4"
            >
              {t.homeSections.menu}
            </button>
            <button
              type="button"
              onClick={() => onNavigateHomeSection('sweets')}
              className="hover:text-[#FFFDF9] hover:underline underline-offset-4"
            >
              {t.homeSections.sweets}
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('gallery')}
              className="hover:text-[#FFFDF9] hover:underline underline-offset-4"
            >
              {t.pages.gallery}
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('audio')}
              className="hover:text-[#FFFDF9] hover:underline underline-offset-4"
            >
              {t.pages.audio}
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('video')}
              className="hover:text-[#FFFDF9] hover:underline underline-offset-4"
            >
              {t.pages.video}
            </button>
            <button
              type="button"
              onClick={() => onNavigateHomeSection('contact')}
              className="hover:text-[#FFFDF9] hover:underline underline-offset-4"
            >
              {t.homeSections.contact}
            </button>
          </nav>

          <button
            type="button"
            onClick={handleScrollTop}
            aria-label={t.footer.topAria}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#3B2314] hover:bg-[#5C3A21] text-[#FAF5EE] text-xs font-semibold transition-colors self-start md:self-auto shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.footer.topButton}</span>
          </button>
        </div>

        <p className="pt-5 border-t border-[#FAF5EE]/12 text-xs text-[#E5D3BC]/75">
          {t.footer.copyright(year)}
        </p>
      </div>
    </footer>
  );
}
