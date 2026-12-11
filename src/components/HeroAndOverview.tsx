import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Film, Images, Music } from 'lucide-react';
import { HOME_IMAGES } from '../data/cafeData';
import type { Language, Translations } from '../i18n/translations';
import type { PageId } from '../utils/cafeLogic';

interface HeroAndOverviewProps {
  lang: Language;
  t: Translations;
  publicImageCount?: number;
  publicAudioCount?: number;
  publicVideoCount?: number;
  onNavigatePage: (page: PageId) => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

export function HeroAndOverview({
  lang,
  t,
  publicImageCount = 0,
  publicAudioCount = 0,
  publicVideoCount = 0,
  onNavigatePage,
  onNavigateHomeSection,
}: HeroAndOverviewProps) {
  const isAr = lang === 'ar';
  const ForwardChevron = isAr ? ChevronLeft : ChevronRight;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section id="home" aria-labelledby="hero-heading">
      {/* Editorial Split Hero with High-Res Coffee Photography */}
      <div className="bg-[#2E1A0F] text-[#FAF5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#E5D3BC]/90 tracking-wide">
                {t.hero.kicker}
              </p>

              <h1
                id="hero-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFFDF9] leading-[1.14] text-balance"
              >
                {t.hero.title}
              </h1>

              <p className="text-base sm:text-lg text-[#EFE3D3]/85 max-w-lg leading-relaxed">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('menu')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#EFE3D3] hover:bg-[#FFFDF9] text-[#2E1A0F] text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <span>{t.hero.exploreMenu}</span>
                  <ForwardChevron className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePage('gallery')}
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#E5D3BC] hover:text-[#FFFDF9] underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  <span>{t.hero.openGalleryPage}</span>
                  <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Hero Editorial Photograph */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] rounded-2xl overflow-hidden bg-[#3B2314] border border-[#E5D3BC]/15">
                <img
                  src={HOME_IMAGES.heroBrew}
                  alt={isAr ? 'كوب كابتشينو طازج في مقهى القمر' : 'Artisanal cappuccino at Moon Café'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal 3-Column Standalone Media Pages Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-[#3B2314]/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            data-testid="home-jump-gallery"
            onClick={() => onNavigatePage('gallery')}
            className="text-start px-5 py-4 rounded-xl bg-[#EFE3D3]/60 hover:bg-[#EFE3D3] border border-[#3B2314]/12 transition-colors flex items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-[#3B2314] text-[#FAF5EE] flex items-center justify-center shrink-0">
                <Images className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-[#2E1A0F]">
                  {t.pages.gallery}
                </h2>
                <p className="text-xs text-[#7A4E2D] truncate">
                  {publicImageCount > 0
                    ? isAr
                      ? `${publicImageCount} صور محمّلة · JPG · PNG · GIF · SVG`
                      : `${publicImageCount} Loaded · JPG · PNG · GIF · SVG`
                    : t.hero.galleryCardSub}
                </p>
              </div>
            </div>
            <ForwardArrow
              className="w-4 h-4 text-[#5C3A21] shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            data-testid="home-jump-audio"
            onClick={() => onNavigatePage('audio')}
            className="text-start px-5 py-4 rounded-xl bg-[#EFE3D3]/60 hover:bg-[#EFE3D3] border border-[#3B2314]/12 transition-colors flex items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-[#3B2314] text-[#FAF5EE] flex items-center justify-center shrink-0">
                <Music className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-[#2E1A0F]">
                  {t.pages.audio}
                </h2>
                <p className="text-xs text-[#7A4E2D] truncate">
                  {publicAudioCount > 0
                    ? isAr
                      ? `${publicAudioCount} صوتيات محمّلة · MP3 · WAV · OGG`
                      : `${publicAudioCount} Loaded · MP3 · WAV · OGG`
                    : t.hero.audioCardSub}
                </p>
              </div>
            </div>
            <ForwardArrow
              className="w-4 h-4 text-[#5C3A21] shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            data-testid="home-jump-video"
            onClick={() => onNavigatePage('video')}
            className="text-start px-5 py-4 rounded-xl bg-[#EFE3D3]/60 hover:bg-[#EFE3D3] border border-[#3B2314]/12 transition-colors flex items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-[#3B2314] text-[#FAF5EE] flex items-center justify-center shrink-0">
                <Film className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-[#2E1A0F]">
                  {t.pages.video}
                </h2>
                <p className="text-xs text-[#7A4E2D] truncate">
                  {publicVideoCount > 0
                    ? isAr
                      ? `${publicVideoCount} فيديوهات محمّلة · MP4 · WebM`
                      : `${publicVideoCount} Loaded · MP4 · WebM`
                    : t.hero.videoCardSub}
                </p>
              </div>
            </div>
            <ForwardArrow
              className="w-4 h-4 text-[#5C3A21] shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
