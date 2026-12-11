import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Maximize2,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { IMAGE_TEMPLATE_SLOTS } from '../data/cafeData';
import type { Language, Translations } from '../i18n/translations';
import {
  formatFileSize,
  isAllowedFileExtension,
  matchPublicFilesToSlot,
  type ImageSlotFormat,
  type PageId,
  type PublicMediaFile,
} from '../utils/cafeLogic';
import { fetchPublicMediaManifest } from '../utils/publicMedia';

interface ImagesGalleryPageProps {
  lang: Language;
  t: Translations;
  initialFiles?: PublicMediaFile[];
  onNavigatePage: (page: PageId) => void;
}

interface LocalPreviewFile {
  url: string;
  fileName: string;
  size: number;
}

interface LightboxItem {
  label: string;
  title: string;
  url: string;
  fileName: string;
  size: number;
  transparent?: boolean;
}

const FORMAT_FILTERS: Array<'all' | ImageSlotFormat> = ['all', 'jpg', 'png', 'gif', 'svg'];

export function ImagesGalleryPage({
  lang,
  t,
  initialFiles = [],
  onNavigatePage,
}: ImagesGalleryPageProps) {
  const isAr = lang === 'ar';
  const [selectedFormat, setSelectedFormat] = useState<'all' | ImageSlotFormat>('all');
  const [publicImages, setPublicImages] = useState<PublicMediaFile[]>(initialFiles);
  const [localFiles, setLocalFiles] = useState<Partial<Record<ImageSlotFormat, LocalPreviewFile>>>(
    {}
  );
  const [slotErrors, setSlotErrors] = useState<Partial<Record<ImageSlotFormat, string>>>({});
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const [lightboxDims, setLightboxDims] = useState<{ w: number; h: number } | null>(null);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const urlsRef = useRef<string[]>([]);

  const loadFromPublicFolder = useCallback(async (showSpinner = false) => {
    if (showSpinner) setIsRefreshing(true);
    try {
      const manifest = await fetchPublicMediaManifest();
      setPublicImages((prev) => {
        if (JSON.stringify(prev) === JSON.stringify(manifest.images)) return prev;
        return manifest.images;
      });
    } finally {
      if (showSpinner) window.setTimeout(() => setIsRefreshing(false), 300);
    }
  }, []);

  useEffect(() => {
    void loadFromPublicFolder(false);
    const syncIfVisible = () => {
      if (document.visibilityState === 'visible') {
        void loadFromPublicFolder(false);
      }
    };
    const timer = window.setInterval(syncIfVisible, 3000);
    window.addEventListener('focus', syncIfVisible);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', syncIfVisible);
      urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [loadFromPublicFolder]);

  useEffect(() => {
    if (!lightbox) return;
    setLightboxDims(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const visibleSlots =
    selectedFormat === 'all'
      ? IMAGE_TEMPLATE_SLOTS
      : IMAGE_TEMPLATE_SLOTS.filter((slot) => slot.format === selectedFormat);

  const loadedSlotCount = IMAGE_TEMPLATE_SLOTS.filter((slot) => {
    const hasLocal = Boolean(localFiles[slot.format]);
    const hasPublic = matchPublicFilesToSlot(publicImages, slot.allowedExtensions).length > 0;
    return hasLocal || hasPublic;
  }).length;

  const handleLocalUpload = (
    format: ImageSlotFormat,
    allowedExtensions: string[],
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!isAllowedFileExtension(file.name, allowedExtensions)) {
      setSlotErrors((prev) => ({
        ...prev,
        [format]: t.templates.invalidExtError(allowedExtensions.join(', ')),
      }));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    urlsRef.current.push(objectUrl);

    setLocalFiles((prev) => {
      const existing = prev[format];
      if (existing) URL.revokeObjectURL(existing.url);
      return {
        ...prev,
        [format]: { url: objectUrl, fileName: file.name, size: file.size },
      };
    });

    setSlotErrors((prev) => {
      const next = { ...prev };
      delete next[format];
      return next;
    });
  };

  const handleRemoveLocal = (format: ImageSlotFormat) => {
    setLocalFiles((prev) => {
      const existing = prev[format];
      if (existing) URL.revokeObjectURL(existing.url);
      const next = { ...prev };
      delete next[format];
      return next;
    });
  };

  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  return (
    <section
      id="images-gallery-page"
      data-testid="images-gallery-page"
      aria-labelledby="gallery-page-heading"
      className="py-10 sm:py-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Compact Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#3B2314]/12 pb-6">
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A4E2D] hover:text-[#2E1A0F] transition-colors"
            >
              <BackIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.templates.backToHome}</span>
            </button>
            <div className="flex flex-wrap items-baseline gap-3">
              <h1
                id="gallery-page-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-[#2E1A0F]"
              >
                {t.templates.galleryPage.title}
              </h1>
              <span className="text-xs font-medium text-[#7A4E2D] tabular-nums">
                {isAr
                  ? `${loadedSlotCount} / 4 صيغ محمّلة`
                  : `${loadedSlotCount} / 4 formats loaded`}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label={t.templates.galleryPage.title}
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE3D3] rounded-lg"
            >
              {FORMAT_FILTERS.map((fmt) => {
                const active = selectedFormat === fmt;
                const isAll = fmt === 'all';
                return (
                  <button
                    key={fmt}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFormat(fmt)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#3B2314] text-[#FAF5EE]'
                        : 'text-[#3B2314] hover:text-[#2E1A0F]'
                    }`}
                  >
                    {isAll ? (
                      t.templates.galleryPage.allFormats
                    ) : (
                      <span dir="ltr" className="font-mono-tech">
                        .{fmt.toUpperCase()}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => void loadFromPublicFolder(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FFFDF9] hover:bg-[#EFE3D3] text-[#3B2314] border border-[#3B2314]/15 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{t.templates.refreshFolder}</span>
            </button>
          </div>
        </div>

        {/* 4 Clean Image Format Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleSlots.map((slot) => {
            const matchedPublic = matchPublicFilesToSlot(publicImages, slot.allowedExtensions);
            const localFile = localFiles[slot.format];
            const activeMedia = localFile
              ? { ...localFile, isPublic: false }
              : matchedPublic[0]
                ? { ...matchedPublic[0], isPublic: true }
                : null;
            const errorMsg = slotErrors[slot.format];
            const inputId = `upload-image-${slot.format}`;
            const isPng = slot.format === 'png';
            const isGif = slot.format === 'gif';
            const cardTitle = isAr ? slot.titleAr : slot.titleEn;

            return (
              <article
                key={slot.id}
                data-testid={`image-template-${slot.format}`}
                className="group bg-[#FFFDF9] rounded-xl border border-[#3B2314]/14 overflow-hidden flex flex-col transition-shadow hover:shadow-md"
              >
                {/* Clean Header */}
                <div className="px-5 py-3.5 border-b border-[#3B2314]/10 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-xl font-bold text-[#2E1A0F]">{cardTitle}</h2>
                    <p className="text-xs text-[#7A4E2D] truncate">
                      {isAr ? slot.subtitleAr : slot.subtitleEn}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className="font-mono-tech text-xs font-bold text-[#FAF5EE] bg-[#3B2314] px-2.5 py-1 rounded-md shrink-0"
                  >
                    .{slot.label}
                  </span>
                </div>

                {/* 4:3 Image Frame */}
                <div className="p-4 flex-1 flex flex-col gap-3.5">
                  <div
                    className={`relative aspect-[4/3] w-full rounded-xl overflow-hidden flex items-center justify-center ${
                      activeMedia
                        ? 'border border-[#3B2314]/12'
                        : 'border-2 border-dashed border-[#7A4E2D]/35'
                    } ${
                      isPng
                        ? 'checkerboard-bg'
                        : isGif && activeMedia
                          ? 'bg-[#1D1009]'
                          : 'bg-[#EFE3D3]/45'
                    }`}
                  >
                    {activeMedia ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              label: slot.label,
                              title: cardTitle,
                              url: activeMedia.url,
                              fileName: activeMedia.fileName,
                              size: activeMedia.size,
                              transparent: isPng,
                            })
                          }
                          aria-label={`${t.templates.galleryPage.zoomPreview} ${activeMedia.fileName}`}
                          className="w-full h-full flex items-center justify-center cursor-zoom-in focus:outline-none"
                        >
                          <img
                            src={activeMedia.url}
                            alt={activeMedia.fileName}
                            className={
                              isPng
                                ? 'max-h-full max-w-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]'
                                : isGif
                                  ? 'max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]'
                                  : 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
                            }
                          />
                        </button>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2.5 end-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2E1A0F]/80 text-[#FAF5EE] text-[11px] font-medium opacity-90 group-hover:opacity-100 transition-opacity"
                        >
                          <Maximize2 className="w-3 h-3" aria-hidden="true" />
                          <span>{t.templates.galleryPage.zoomPreview}</span>
                        </span>
                      </>
                    ) : (
                      <div className="text-center px-4 py-3 rounded-lg bg-[#FFFDF9]/90 border border-[#3B2314]/10 space-y-1.5">
                        <ImagePlus
                          className="w-6 h-6 text-[#7A4E2D] mx-auto"
                          aria-hidden="true"
                        />
                        <p className="text-xs font-semibold text-[#2E1A0F]">
                          {t.templates.emptySlot}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Multi-file strip if user drops >1 image of same format */}
                  {!localFile && matchedPublic.length > 1 && (
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {matchedPublic.map((file) => (
                        <button
                          key={file.url}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              label: slot.label,
                              title: cardTitle,
                              url: file.url,
                              fileName: file.fileName,
                              size: file.size,
                              transparent: isPng,
                            })
                          }
                          className="shrink-0 w-16 h-12 rounded-md overflow-hidden border border-[#3B2314]/20 bg-[#FAF5EE]"
                        >
                          <img
                            src={file.url}
                            alt={file.fileName}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  {errorMsg && (
                    <p role="alert" className="text-xs text-red-800">
                      {errorMsg}
                    </p>
                  )}

                  {/* Compact Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <div className="text-xs text-[#7A4E2D] min-w-0 truncate">
                      {activeMedia ? (
                        <span dir="ltr" className="font-mono-tech text-[#2E1A0F]">
                          {activeMedia.fileName} · {formatFileSize(activeMedia.size)}
                        </span>
                      ) : (
                        <span dir="ltr" className="font-mono-tech">
                          {slot.mimeType}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        id={inputId}
                        type="file"
                        accept={slot.accept}
                        onChange={(e) => handleLocalUpload(slot.format, slot.allowedExtensions, e)}
                        className="sr-only"
                      />
                      <label
                        htmlFor={inputId}
                        className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#3B2314] hover:bg-[#5C3A21] text-[#FAF5EE] text-xs font-semibold transition-colors"
                      >
                        <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {activeMedia ? t.templates.replaceFileBtn : t.templates.chooseFileBtn}
                        </span>
                      </label>

                      {localFile && (
                        <button
                          type="button"
                          onClick={() => handleRemoveLocal(slot.format)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EFE3D3] hover:bg-[#E5D3BC] text-[#3B2314] text-xs font-medium transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.templates.removeFileBtn}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Natural Dimensions Readout */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.fileName}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-[#2E1A0F]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#FAF5EE] rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3 bg-[#2E1A0F] text-[#FAF5EE] flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="text-sm font-bold text-[#FFFDF9]">{lightbox.title}</span>
                <span dir="ltr" className="font-mono-tech text-xs text-[#E5D3BC] truncate">
                  .{lightbox.label} · {lightbox.fileName} · {formatFileSize(lightbox.size)}
                  {lightboxDims ? ` · ${lightboxDims.w}×${lightboxDims.h}` : ''}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label={t.templates.galleryPage.closeLightbox}
                className="p-1.5 rounded-lg hover:bg-[#5C3A21] text-[#FAF5EE] shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div
              className={`p-6 flex items-center justify-center max-h-[78vh] overflow-auto ${
                lightbox.transparent ? 'checkerboard-bg' : 'bg-[#FAF5EE]'
              }`}
            >
              <img
                src={lightbox.url}
                alt={lightbox.fileName}
                onLoad={(e) =>
                  setLightboxDims({
                    w: e.currentTarget.naturalWidth,
                    h: e.currentTarget.naturalHeight,
                  })
                }
                className="max-h-[68vh] max-w-full object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
