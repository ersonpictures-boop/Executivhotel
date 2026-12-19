import { useState } from 'react';
import { CheckCircle2, ExternalLink, Info, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { ROUTE_PATHS } from '../data/routes';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';
import { submitContactMessage, type SubmitOutcome } from '../lib/formSubmit';
import { Link, useRouter } from '../lib/router';

export function ContactPage() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmitOutcome | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (trap.trim()) return;

    if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !subject.trim() || !message.trim() || !consent) {
      setError(
        locale === 'pt'
          ? 'Por favor, preencha os campos obrigatórios, indique um email válido e aceite a política de privacidade.'
          : 'Please complete all required fields with a valid email address and accept the privacy policy.'
      );
      return;
    }

    setError('');
    setSubmitting(true);
    const result = await submitContactMessage({
      locale,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
      consent,
    });
    setSubmitting(false);
    setOutcome(result);
  };

  return (
    <div className="pt-[68px]">
      <section className="bg-navy text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: t.common.breadcrumbsHome, to: ROUTE_PATHS.home[locale] },
              { label: t.nav.contact },
            ]}
          />
          <p className="mt-7 text-xs font-semibold tracking-[0.12em] text-amber-gold-light">
            {t.contactPage.kicker}
          </p>
          <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] max-w-2xl">
            {t.contactPage.title}
          </h1>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-white/80 max-w-2xl">
            {t.contactPage.lead}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Primary Contact Details */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-navy mb-6">
                  {t.contactPage.infoTitle}
                </h2>
                <div className="border-t border-hairline divide-y divide-hairline text-sm">
                  <div className="py-4 flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-amber-gold shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-muted">{t.contactPage.addressLabel}</p>
                      <p className="mt-0.5 text-navy font-medium">
                        {locale === 'pt' ? SITE_CONFIG.address.fullPt : SITE_CONFIG.address.fullEn}
                      </p>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3">
                    <Phone className="h-4 w-4 text-amber-gold shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-muted">{t.contactPage.phoneLabel}</p>
                      <a
                        href={SITE_CONFIG.primaryContacts.telephoneHref}
                        className="mt-0.5 inline-block text-navy font-medium hover:text-amber-gold-text tabular-nums"
                      >
                        {SITE_CONFIG.primaryContacts.telephone}
                      </a>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3">
                    <Mail className="h-4 w-4 text-amber-gold shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-muted">{t.contactPage.emailLabel}</p>
                      <a
                        href={SITE_CONFIG.primaryContacts.emailHref}
                        className="mt-0.5 inline-block text-navy font-medium hover:text-amber-gold-text"
                      >
                        {SITE_CONFIG.primaryContacts.email}
                      </a>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3">
                    <MessageCircle className="h-4 w-4 text-[#1C6B47] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-muted">{t.contactPage.whatsappLabel}</p>
                      <a
                        href={buildWhatsAppUrl({ locale })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block text-navy font-medium hover:text-amber-gold-text"
                      >
                        {t.common.whatsappInquiry}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Contacts Notice */}
              <div className="border border-hairline bg-coastal-grey p-5 text-xs leading-relaxed text-slate-muted space-y-2">
                <div className="flex items-center gap-2 font-semibold text-navy text-sm">
                  <Info className="h-4 w-4 text-amber-gold-text shrink-0" aria-hidden="true" />
                  <span>{t.contactPage.verificationTitle}</span>
                </div>
                <p>{t.contactPage.verificationText}</p>
                <p className="pt-1 font-medium text-navy/80">
                  {t.contactPage.socialTitle}:{' '}
                  <span className="font-normal text-slate-muted">{t.contactPage.socialPending}</span>
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="border border-hairline p-7 sm:p-9 bg-white">
                <h2 className="font-serif text-3xl font-semibold text-navy">
                  {t.contactPage.formTitle}
                </h2>
                <p className="mt-2 text-sm text-slate-muted">{t.contactPage.formSubtitle}</p>

                {outcome?.status === 'sent' && (
                  <div className="mt-6 border border-[#1C6B47]/30 bg-[#F2F8F5] p-5 flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#1C6B47] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-sm text-charcoal">
                      <p>{t.contactPage.formSuccess}</p>
                      <p className="mt-1 text-xs text-navy tabular-nums">Ref: {outcome.reference}</p>
                    </div>
                  </div>
                )}

                {outcome && (outcome.status === 'unconfigured' || outcome.status === 'error') && (
                  <div className="mt-6 border border-amber-gold/40 bg-[#FBF8F1] p-5 space-y-3 text-sm">
                    <p className="text-navy font-medium">
                      {outcome.status === 'unconfigured'
                        ? t.reservationsPage.unconfigured.title
                        : t.reservationsPage.error.title}
                    </p>
                    <p className="text-charcoal/85 text-xs leading-relaxed">
                      {outcome.status === 'unconfigured'
                        ? t.reservationsPage.unconfigured.body
                        : t.reservationsPage.error.body}
                    </p>
                    <a
                      href={outcome.mailtoHref}
                      className="inline-flex items-center gap-2 bg-navy px-4 py-2.5 text-xs font-semibold text-white rounded-sm"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.reservationsPage.unconfigured.openMailClient}
                    </a>
                  </div>
                )}

                {!outcome && (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="hidden" aria-hidden="true">
                      <input type="text" tabIndex={-1} value={trap} onChange={(e) => setTrap(e.target.value)} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="ct-name" className="block text-xs font-semibold text-navy mb-1.5">
                          {t.reservationsPage.form.fullName} *
                        </label>
                        <input
                          id="ct-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full h-11 border border-hairline px-3.5 text-sm text-navy rounded-sm focus:border-navy focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="ct-email" className="block text-xs font-semibold text-navy mb-1.5">
                          {t.reservationsPage.form.email} *
                        </label>
                        <input
                          id="ct-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full h-11 border border-hairline px-3.5 text-sm text-navy rounded-sm focus:border-navy focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="ct-phone" className="block text-xs font-semibold text-navy mb-1.5">
                          {t.reservationsPage.form.phone}
                        </label>
                        <input
                          id="ct-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full h-11 border border-hairline px-3.5 text-sm text-navy rounded-sm tabular-nums focus:border-navy focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="ct-subject" className="block text-xs font-semibold text-navy mb-1.5">
                          {t.contactPage.formSubject} *
                        </label>
                        <input
                          id="ct-subject"
                          type="text"
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full h-11 border border-hairline px-3.5 text-sm text-navy rounded-sm focus:border-navy focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ct-message" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.contactPage.formMessage} *
                      </label>
                      <textarea
                        id="ct-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full border border-hairline p-3.5 text-sm text-navy rounded-sm focus:border-navy focus:outline-none"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-charcoal/85 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-navy shrink-0"
                      />
                      <span>
                        {t.reservationsPage.form.privacyLabel}{' '}
                        <Link
                          to={ROUTE_PATHS.privacy[locale]}
                          className="text-navy underline underline-offset-4 hover:text-amber-gold-text"
                        >
                          {t.reservationsPage.form.privacyLink}
                        </Link>
                        .
                      </span>
                    </label>

                    {error && (
                      <p className="text-xs text-red-700" role="alert">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-12 items-center justify-center bg-navy px-7 text-sm font-semibold text-white hover:bg-navy-light disabled:opacity-60 transition-colors rounded-sm"
                    >
                      {submitting ? t.reservationsPage.form.submitting : t.contactPage.formSubmit}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Location Card with Official Entrance Photo & Directions */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 border border-hairline overflow-hidden bg-coastal-grey">
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-navy">
              <SmartImage
                src="/assets/hotel/exterior/facade-entrance.jpg"
                alt={
                  locale === 'pt'
                    ? 'Acesso principal do Hotel Executivo na Rua Dr. Vieira Machado, Restinga, Lobito'
                    : 'Street entrance to Hotel Executivo on Rua Dr. Vieira Machado, Restinga, Lobito'
                }
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
              <h2 className="font-serif text-3xl font-semibold text-navy">
                {t.contactPage.mapTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                {t.contactPage.mapDesc}
              </p>
              <p className="mt-4 text-sm font-medium text-navy">
                {locale === 'pt' ? SITE_CONFIG.address.fullPt : SITE_CONFIG.address.fullEn}
              </p>
              <div className="mt-6">
                <a
                  href={SITE_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-amber-gold px-5 py-3 text-sm font-semibold text-white hover:bg-amber-gold-hover transition-colors rounded-sm"
                >
                  {t.contactPage.directionsCta}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
