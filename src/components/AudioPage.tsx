import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Music2,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import { AUDIO_TEMPLATE_SLOTS } from '../data/cafeData';
import type { Language, Translations } from '../i18n/translations';
import {
  formatFileSize,
  isAllowedFileExtension,
  matchPublicFilesToSlot,
  type AudioSlotFormat,
  type PageId,
  type PublicMediaFile,
} from '../utils/cafeLogic';
import { fetchPublicMediaManifest } from '../utils/publicMedia';

interface AudioPageProps {
  lang: Language;
  t: Translations;
  initialFiles?: PublicMediaFile[];
  onNavigatePage: (page: PageId) => void;
}

interface LocalAudioFile {
  url: string;
  fileName: string;
  size: number;
}

const WAVEFORM_BARS = [24, 42, 68, 36, 82, 54, 92, 48, 76, 38, 86, 60, 44, 72, 32];

export function AudioPage({ lang, t, initialFiles = [], onNavigatePage }: AudioPageProps) {
  const isAr = lang === 'ar';
  const [publicAudio, setPublicAudio] = useState<PublicMediaFile[]>(initialFiles);
  const [localFiles, setLocalFiles] = useState<Partial<Record<AudioSlotFormat, LocalAudioFile>>>(
    {}
  );
  const [slotErrors, setSlotErrors] = useState<Partial<Record<AudioSlotFormat, string>>>({});
  const [selectedPublicIndex, setSelectedPublicIndex] = useState<
    Partial<Record<AudioSlotFormat, number>>
  >({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const urlsRef = useRef<string[]>([]);

  const loadFromPublicFolder = useCallback(async (showSpinner = false) => {
    if (showSpinner) setIsRefreshing(true);
    try {
      const manifest = await fetchPublicMediaManifest();
      setPublicAudio((prev) => {
        if (JSON.stringify(prev) === JSON.stringify(manifest.audio)) return prev;
        return manifest.audio;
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

  const loadedSlotCount = AUDIO_TEMPLATE_SLOTS.filter((slot) => {
    const hasLocal = Boolean(localFiles[slot.format]);
    const hasPublic = matchPublicFilesToSlot(publicAudio, slot.allowedExtensions).length > 0;
    return hasLocal || hasPublic;
  }).length;

  const handleLocalUpload = (
    format: AudioSlotFormat,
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

  const handleRemoveLocal = (format: AudioSlotFormat) => {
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
      id="audio-page"
      data-testid="audio-page"
      aria-labelledby="audio-page-heading"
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
                id="audio-page-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-[#2E1A0F]"
              >
                {t.templates.audioPage.title}
              </h1>
              <span className="text-xs font-medium text-[#7A4E2D] tabular-nums">
                {isAr
                  ? `${loadedSlotCount} / 3 صيغ محمّلة`
                  : `${loadedSlotCount} / 3 formats loaded`}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void loadFromPublicFolder(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFFDF9] hover:bg-[#EFE3D3] text-[#3B2314] border border-[#3B2314]/15 text-xs font-semibold transition-colors self-start sm:self-auto"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{t.templates.refreshFolder}</span>
          </button>
        </div>

        {/* 3 Clean Audio Template Cards (MP3, WAV, OGG) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {AUDIO_TEMPLATE_SLOTS.map((slot) => {
            const matchedPublic = matchPublicFilesToSlot(publicAudio, slot.allowedExtensions);
            const activePublicIdx = Math.min(
              selectedPublicIndex[slot.format] ?? 0,
              Math.max(matchedPublic.length - 1, 0)
            );
            const selectedPublic = matchedPublic[activePublicIdx];
            const localFile = localFiles[slot.format];
            const activeMedia = localFile
              ? { ...localFile, isPublic: false }
              : selectedPublic
                ? { ...selectedPublic, isPublic: true }
                : null;
            const errorMsg = slotErrors[slot.format];
            const inputId = `upload-audio-${slot.format}`;

            return (
              <article
                key={slot.id}
                data-testid={`audio-template-${slot.format}`}
                className="bg-[#FFFDF9] rounded-xl border border-[#3B2314]/14 overflow-hidden flex flex-col justify-between"
              >
                <div className="px-5 py-3.5 border-b border-[#3B2314]/10 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-xl font-bold text-[#2E1A0F]">
                      {isAr ? slot.titleAr : slot.titleEn}
                    </h2>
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

                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="rounded-xl border-2 border-dashed border-[#7A4E2D]/35 bg-[#FAF5EE] p-5 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#3B2314] text-[#FAF5EE] flex items-center justify-center shrink-0">
                        <Music2 className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div
                        aria-hidden="true"
                        className="flex-1 flex items-center justify-end gap-1 h-8 px-1"
                        dir="ltr"
                      >
                        {WAVEFORM_BARS.map((height, idx) => (
                          <span
                            key={idx}
                            className={`w-1 rounded-full ${
                              activeMedia ? 'bg-[#3B2314]' : 'bg-[#7A4E2D]/30'
                            }`}
                            style={{ height: `${Math.round((height / 100) * 28)}px` }}
                          />
                        ))}
                      </div>
                    </div>

                    {activeMedia ? (
                      <div className="space-y-2.5">
                        <p dir="ltr" className="font-mono-tech text-xs text-[#2E1A0F] truncate">
                          {activeMedia.fileName} · {formatFileSize(activeMedia.size)}
                        </p>
                        <audio controls className="w-full" src={activeMedia.url}>
                          <source src={activeMedia.url} type={slot.mimeType} />
                        </audio>
                        {!localFile && matchedPublic.length > 1 && (
                          <div className="flex flex-wrap gap-1.5 pt-1" dir="ltr">
                            {matchedPublic.map((file, idx) => (
                              <button
                                key={file.url}
                                type="button"
                                onClick={() =>
                                  setSelectedPublicIndex((prev) => ({
                                    ...prev,
                                    [slot.format]: idx,
                                  }))
                                }
                                className={`font-mono-tech text-[11px] px-2 py-0.5 rounded border truncate max-w-[140px] ${
                                  idx === activePublicIdx
                                    ? 'bg-[#3B2314] text-[#FAF5EE] border-[#3B2314]'
                                    : 'bg-[#FFFDF9] text-[#3B2314] border-[#3B2314]/15 hover:bg-[#EFE3D3]'
                                }`}
                              >
                                {file.fileName}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#2E1A0F]">
                          {t.templates.emptySlot}
                        </p>
                      </div>
                    )}
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs text-red-800">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span dir="ltr" className="font-mono-tech text-[11px] text-[#7A4E2D]">
                      {slot.mimeType}
                    </span>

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
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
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
    </section>
  );
}
