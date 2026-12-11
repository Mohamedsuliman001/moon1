import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/cafeData';
import type { Language, Translations } from '../i18n/translations';
import {
  validateContactForm,
  type ContactFormValues,
} from '../utils/cafeLogic';

interface ContactSectionProps {
  lang: Language;
  t: Translations;
}

interface SubmittedInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}

const MAP_LANDMARKS = [
  { id: 'moon-cafe', labelAr: 'مقهى القمر', labelEn: 'Moon Café', x: 52, y: 48, primary: true },
  { id: 'seafront', labelAr: 'الكورنيش', labelEn: 'Corniche', x: 24, y: 26 },
  { id: 'university', labelAr: 'طريق الجامعة', labelEn: 'University Ave', x: 78, y: 66 },
];

export function ContactSection({ lang, t }: ContactSectionProps) {
  const isAr = lang === 'ar';
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: t.contact.topics[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submissions, setSubmissions] = useState<SubmittedInquiry[]>([]);
  const [mapZoom, setMapZoom] = useState<number>(1);
  const [selectedPinId, setSelectedPinId] = useState<string>('moon-cafe');

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      subject: t.contact.topics[0],
    }));
    setErrors({});
  }, [lang, t.contact.topics]);

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm(formValues, lang);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    const entry: SubmittedInquiry = {
      id: `MC-${1001 + submissions.length}`,
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      subject: formValues.subject,
      message: formValues.message.trim(),
    };

    setSubmissions((prev) => [entry, ...prev]);
    setErrors({});
    setFormValues({
      name: '',
      email: '',
      subject: t.contact.topics[0],
      message: '',
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-14 sm:py-16 border-t border-[#3B2314]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h2
          id="contact-heading"
          className="font-display text-3xl sm:text-4xl font-bold text-[#2E1A0F]"
        >
          {t.contact.title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info & Interactive Map */}
          <div className="lg:col-span-5 bg-[#EFE3D3] rounded-xl p-6 border border-[#3B2314]/12 space-y-5">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#2E1A0F]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#5C3A21] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#7A4E2D]">{t.contact.addressLabel}</dt>
                  <dd className="font-medium">{t.contact.addressValue}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#5C3A21] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#7A4E2D]">{t.contact.hoursLabel}</dt>
                  <dd className="font-medium">{t.contact.hoursValue}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#5C3A21] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#7A4E2D]">{t.contact.phoneLabel}</dt>
                  <dd className="font-medium tabular-nums" dir="ltr">
                    <a href="tel:+218911234567" className="hover:underline">
                      {CONTACT_INFO.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#5C3A21] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#7A4E2D]">{t.contact.emailLabel}</dt>
                  <dd className="font-medium" dir="ltr">
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:underline">
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Interactive SVG Street Map */}
            <div className="rounded-xl overflow-hidden border border-[#3B2314]/15 bg-[#E5D3BC]">
              <div className="flex items-center justify-between px-3.5 py-2 bg-[#3B2314] text-[#FAF5EE] text-xs">
                <span className="font-medium">{t.contact.mapTitle}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                    aria-label={t.contact.zoomOutAria}
                    className="p-1 rounded hover:bg-[#5C3A21] transition-colors"
                  >
                    <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                    aria-label={t.contact.zoomInAria}
                    className="p-1 rounded hover:bg-[#5C3A21] transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative h-52 overflow-hidden bg-[#E5D3BC]" dir="ltr">
                <div
                  className="w-full h-full transition-transform duration-200 origin-center"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  <svg viewBox="0 0 400 220" className="w-full h-full" aria-hidden="true">
                    <path d="M0 0 H155 C130 42, 85 55, 0 72 Z" fill="#C9D8D6" opacity="0.7" />
                    <rect x="20" y="88" width="95" height="52" rx="4" fill="#EFE3D3" />
                    <rect x="135" y="72" width="118" height="68" rx="4" fill="#EFE3D3" />
                    <rect x="272" y="72" width="108" height="68" rx="4" fill="#EFE3D3" />
                    <rect x="20" y="156" width="150" height="48" rx="4" fill="#EFE3D3" />
                    <rect x="190" y="156" width="190" height="48" rx="4" fill="#EFE3D3" />
                    <path
                      d="M0 148 H400 M125 0 V220 M262 28 V220 M155 48 L400 48"
                      stroke="#FAF5EE"
                      strokeWidth="9"
                      fill="none"
                    />
                    <path
                      d="M0 105 H400"
                      stroke="#7A4E2D"
                      strokeWidth="3.5"
                      strokeDasharray="6 4"
                      opacity="0.65"
                      fill="none"
                    />
                  </svg>

                  {MAP_LANDMARKS.map((pin) => {
                    const active = pin.id === selectedPinId;
                    const pinLabel = isAr ? pin.labelAr : pin.labelEn;
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => setSelectedPinId(pin.id)}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        aria-label={pinLabel}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-xs font-semibold shadow-sm transition-transform flex items-center gap-1 whitespace-nowrap ${
                          pin.primary
                            ? 'bg-[#3B2314] text-[#FAF5EE] ring-2 ring-[#FAF5EE]'
                            : active
                              ? 'bg-[#5C3A21] text-[#FAF5EE]'
                              : 'bg-[#FFFDF9] text-[#3B2314] border border-[#3B2314]/25'
                        }`}
                      >
                        <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{pinLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Concise Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFDF9] rounded-xl p-6 sm:p-7 border border-[#3B2314]/12">
            <h3 className="font-display text-2xl font-bold text-[#2E1A0F] mb-5">
              {t.contact.formTitle}
            </h3>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#5C3A21] mb-1.5"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formValues.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    placeholder={t.contact.namePlaceholder}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-[#FAF5EE] text-[#2E1A0F] text-sm border transition-colors ${
                      errors.name ? 'border-red-700' : 'border-[#3B2314]/20 focus:border-[#5C3A21]'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-red-800">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#5C3A21] mb-1.5"
                  >
                    {t.contact.emailFieldLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    dir="ltr"
                    value={formValues.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder={t.contact.emailPlaceholder}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-[#FAF5EE] text-[#2E1A0F] text-sm border transition-colors ${
                      errors.email ? 'border-red-700' : 'border-[#3B2314]/20 focus:border-[#5C3A21]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-red-800">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#5C3A21] mb-1.5"
                >
                  {t.contact.topicLabel}
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formValues.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF5EE] text-[#2E1A0F] text-sm border border-[#3B2314]/20 focus:border-[#5C3A21]"
                >
                  {t.contact.topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#5C3A21] mb-1.5"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={formValues.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  placeholder={t.contact.messagePlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-[#FAF5EE] text-[#2E1A0F] text-sm border transition-colors resize-y ${
                    errors.message ? 'border-red-700' : 'border-[#3B2314]/20 focus:border-[#5C3A21]'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs text-red-800">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#3B2314] hover:bg-[#5C3A21] text-[#FAF5EE] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.sendButton}</span>
                </button>
              </div>
            </form>

            {submissions.length > 0 && (
              <div
                data-testid="contact-submissions"
                aria-live="polite"
                className="mt-6 pt-5 border-t border-[#3B2314]/12 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-[#2E1A0F] text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 text-[#5C3A21] shrink-0" aria-hidden="true" />
                  <span>{t.contact.receivedTitle(submissions.length)}</span>
                </div>
                <ul className="space-y-2">
                  {submissions.map((item) => (
                    <li
                      key={item.id}
                      className="p-3.5 rounded-lg bg-[#EFE3D3]/60 border border-[#3B2314]/12 text-xs text-[#3B2314]"
                    >
                      <div className="flex items-center justify-between gap-2 text-[#7A4E2D]">
                        <strong className="text-[#2E1A0F]">{item.name} · {item.subject}</strong>
                        <span dir="ltr" className="font-mono-tech">
                          {t.contact.refPrefix} {item.id}
                        </span>
                      </div>
                      <p className="mt-1 text-sm">{item.message}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
