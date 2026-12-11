import { useState } from 'react';
import { HOME_IMAGES } from '../data/cafeData';
import type { Language, Translations } from '../i18n/translations';
import type { PageId } from '../utils/cafeLogic';

interface AboutSectionProps {
  lang: Language;
  t: Translations;
  onNavigatePage: (page: PageId) => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

type TextMode = 'plain' | 'formatted' | 'hypertext' | 'structured';
type TextFont = 'editorial' | 'modern' | 'mono';
type TextScale = 'sm' | 'md' | 'lg';

const STRUCTURED_SNIPPET = `<article class="moon-cafe-card">
  <h3>Moon Café · Khoms</h3>
  <p data-price="3.50">Cappuccino</p>
</article>`;

export function AboutSection({
  lang,
  t,
  onNavigatePage,
  onNavigateHomeSection,
}: AboutSectionProps) {
  const isAr = lang === 'ar';
  const [textMode, setTextMode] = useState<TextMode>('formatted');
  const [textFont, setTextFont] = useState<TextFont>('editorial');
  const [textScale, setTextScale] = useState<TextScale>('md');

  const fontClass =
    textFont === 'editorial'
      ? 'font-editorial'
      : textFont === 'modern'
        ? 'font-modern'
        : isAr
          ? 'font-modern tracking-wide tabular-nums'
          : 'font-mono-tech';

  const scaleClass =
    textScale === 'sm'
      ? 'text-sm leading-relaxed'
      : textScale === 'lg'
        ? 'text-lg leading-loose'
        : 'text-base leading-relaxed';

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 py-14 sm:py-16 border-t border-[#3B2314]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Story + Cozy Cafe Interior Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#EFE3D3] border border-[#3B2314]/12">
              <img
                src={HOME_IMAGES.cafeInterior}
                alt={isAr ? 'التصميم الداخلي الهادئ لمقهى القمر' : 'Cozy interior of Moon Café'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#2E1A0F]"
            >
              {t.about.title}
            </h2>
            <p className="text-base text-[#5C3A21] leading-relaxed">{t.about.story}</p>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#3B2314]/12">
              <div>
                <p className="font-mono-tech text-2xl font-bold text-[#2E1A0F]">
                  <span dir="ltr" className="inline-block">
                    100%
                  </span>
                </p>
                <p className="text-xs text-[#7A4E2D] mt-0.5">
                  {isAr ? 'أرابيكا محمصة' : 'Arabica Roast'}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-2xl font-bold text-[#2E1A0F]">
                  <span dir="ltr" className="inline-block">
                    08:00 – 23:00
                  </span>
                </p>
                <p className="text-xs text-[#7A4E2D] mt-0.5">
                  {isAr ? 'مفتوح يومياً' : 'Open Daily'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Interactive Digital Text Types Strip */}
        <div
          id="text-lab"
          className="bg-[#FFFDF9] rounded-xl border border-[#3B2314]/12 p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-[#2E1A0F]">
              {t.about.textLabTitle}
            </h3>

            <div className="flex flex-wrap items-center gap-3">
              {/* Text Modes */}
              <div
                role="tablist"
                aria-label={t.about.textLabTitle}
                className="flex flex-wrap gap-1 p-1 bg-[#EFE3D3] rounded-lg"
              >
                {(['plain', 'formatted', 'hypertext', 'structured'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={textMode === mode}
                    onClick={() => setTextMode(mode)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      textMode === mode
                        ? 'bg-[#3B2314] text-[#FAF5EE]'
                        : 'text-[#3B2314] hover:text-[#2E1A0F]'
                    }`}
                  >
                    {t.about.textModes[mode]}
                  </button>
                ))}
              </div>

              {/* Font + Scale */}
              <div className="flex items-center gap-1 text-xs">
                {(['editorial', 'modern', 'mono'] as const).map((font) => (
                  <button
                    key={font}
                    type="button"
                    onClick={() => setTextFont(font)}
                    className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                      textFont === font
                        ? 'bg-[#5C3A21] text-[#FFFDF9]'
                        : 'bg-[#FAF5EE] text-[#3B2314] border border-[#3B2314]/12'
                    }`}
                  >
                    {t.about.textFonts[font]}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 text-xs">
                {(['sm', 'md', 'lg'] as const).map((scale) => (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => setTextScale(scale)}
                    className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                      textScale === scale
                        ? 'bg-[#5C3A21] text-[#FFFDF9]'
                        : 'bg-[#FAF5EE] text-[#3B2314] border border-[#3B2314]/12'
                    }`}
                  >
                    {t.about.textSizes[scale]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={`rounded-lg bg-[#FAF5EE] border border-[#3B2314]/10 p-4 sm:p-5 ${fontClass} ${scaleClass}`}>
            {textMode === 'plain' && (
              <p className="text-[#2E1A0F]">
                {isAr
                  ? 'مقهى القمر — الخُمس، شارع القهوة. نص بسيط خالٍ من التنسيقات والروابط.'
                  : 'Moon Cafe — Coffee Street, Khoms. Raw plain text without styling or links.'}
              </p>
            )}

            {textMode === 'formatted' && (
              <p className="text-[#2E1A0F]">
                {isAr ? (
                  <>
                    <strong>قهوة جيدة</strong> .. <em className="text-[#7A4E2D]">مزاج أفضل</em> —
                    تباين الأوزان والخط المائل يبرز المعنى في{' '}
                    <mark className="bg-[#E5D3BC] text-[#2E1A0F] px-1 rounded">النص المنسّق</mark>.
                  </>
                ) : (
                  <>
                    <strong>Good Coffee</strong> .. <em className="text-[#7A4E2D]">Better Mood</em> —
                    weight contrast and <mark className="bg-[#E5D3BC] text-[#2E1A0F] px-1 rounded">highlights</mark> shape formatted text.
                  </>
                )}
              </p>
            )}

            {textMode === 'hypertext' && (
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('menu')}
                  className="underline underline-offset-4 font-semibold text-[#5C3A21] hover:text-[#2E1A0F]"
                >
                  {t.homeSections.menu}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('gallery')}
                  className="underline underline-offset-4 font-semibold text-[#5C3A21] hover:text-[#2E1A0F]"
                >
                  {t.pages.gallery}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('audio')}
                  className="underline underline-offset-4 font-semibold text-[#5C3A21] hover:text-[#2E1A0F]"
                >
                  {t.pages.audio}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('video')}
                  className="underline underline-offset-4 font-semibold text-[#5C3A21] hover:text-[#2E1A0F]"
                >
                  {t.pages.video}
                </button>
              </div>
            )}

            {textMode === 'structured' && (
              <pre
                dir="ltr"
                className="font-mono-tech text-xs bg-[#2E1A0F] text-[#EFE3D3] rounded-lg p-3.5 overflow-x-auto leading-relaxed"
              >
                <code>{STRUCTURED_SNIPPET}</code>
              </pre>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
