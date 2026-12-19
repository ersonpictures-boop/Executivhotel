import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Mail, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ROOM_CATEGORIES } from '../data/rooms';
import { ROUTE_PATHS } from '../data/routes';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';
import { submitReservationInquiry, type SubmitOutcome } from '../lib/formSubmit';
import { Link, useRouter } from '../lib/router';

function getTodayIso(): string {
  return new Date().toISOString().split('T')[0];
}

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  roomsCount?: string;
  consent?: string;
}

export function ReservationsPage() {
  const { match, search } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState(getTodayIso());
  const [checkOut, setCheckOut] = useState(getTomorrowIso());
  const [guests, setGuests] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [roomId, setRoomId] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmitOutcome | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const paramCheckIn = params.get('checkIn');
    const paramCheckOut = params.get('checkOut');
    const paramGuests = params.get('guests');
    const paramRoom = params.get('room');

    if (paramCheckIn) setCheckIn(paramCheckIn);
    if (paramCheckOut) setCheckOut(paramCheckOut);
    if (paramGuests && Number(paramGuests) >= 1) setGuests(Number(paramGuests));
    if (paramRoom && ROOM_CATEGORIES.some((r) => r.id === paramRoom)) setRoomId(paramRoom);
  }, [search]);

  const selectedRoomLabel =
    ROOM_CATEGORIES.find((r) => r.id === roomId)?.name[locale] || t.reservationsPage.form.categoryAny;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const today = getTodayIso();

    if (!fullName.trim()) next.fullName = t.reservationsPage.validation.fullNameRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = t.reservationsPage.validation.emailInvalid;
    }
    if (!phone.trim() || phone.trim().length < 6) {
      next.phone = t.reservationsPage.validation.phoneRequired;
    }
    if (!checkIn) {
      next.checkIn = t.reservationsPage.validation.checkInRequired;
    } else if (checkIn < today) {
      next.checkIn = t.reservationsPage.validation.checkInPast;
    }
    if (!checkOut) {
      next.checkOut = t.reservationsPage.validation.checkOutRequired;
    } else if (checkIn && checkOut <= checkIn) {
      next.checkOut = t.reservationsPage.validation.checkOutAfterCheckIn;
    }
    if (!Number.isFinite(guests) || guests < 1) {
      next.guests = t.reservationsPage.validation.guestsInvalid;
    }
    if (!Number.isFinite(roomsCount) || roomsCount < 1) {
      next.roomsCount = t.reservationsPage.validation.roomsInvalid;
    }
    if (!consent) {
      next.consent = t.reservationsPage.validation.privacyRequired;
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (websiteTrap.trim().length > 0) {
      // Silent honeypot discard for automated bots
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    const result = await submitReservationInquiry({
      locale,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      checkIn,
      checkOut,
      guests,
      roomsCount,
      roomCategory: selectedRoomLabel,
      notes: notes.trim(),
      consent,
    });
    setSubmitting(false);
    setOutcome(result);
  };

  const whatsAppHref = buildWhatsAppUrl({
    locale,
    fullName: fullName.trim() || undefined,
    email: email.trim() || undefined,
    phone: phone.trim() || undefined,
    roomName: roomId ? selectedRoomLabel : undefined,
    checkIn,
    checkOut,
    guests,
    roomsCount,
    notes: notes.trim() || undefined,
  });

  const resetForm = () => {
    setOutcome(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setConsent(false);
    setErrors({});
  };

  return (
    <div className="pt-[68px]">
      <section className="bg-navy text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: t.common.breadcrumbsHome, to: ROUTE_PATHS.home[locale] },
              { label: t.nav.reserve },
            ]}
          />
          <p className="mt-7 text-xs font-semibold tracking-[0.12em] text-amber-gold-light">
            {t.reservationsPage.kicker}
          </p>
          <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] max-w-2xl">
            {t.reservationsPage.title}
          </h1>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-white/80 max-w-2xl">
            {t.reservationsPage.lead}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Form Column */}
            <div className="lg:col-span-8">
              <div className="mb-8 border border-hairline bg-coastal-grey p-5 flex items-start gap-3">
                <Info className="h-5 w-5 text-amber-gold-text shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm leading-relaxed">
                  <p className="font-semibold text-navy">{t.reservationsPage.importantNoteTitle}</p>
                  <p className="mt-1 text-slate-muted">{t.reservationsPage.importantNoteBody}</p>
                </div>
              </div>

              {outcome?.status === 'sent' && (
                <div className="border border-[#1C6B47]/30 bg-[#F2F8F5] p-7 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#1C6B47] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-navy">
                        {t.reservationsPage.success.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                        {t.reservationsPage.success.body}
                      </p>
                      <p className="mt-3 text-xs font-medium text-navy tabular-nums">
                        {t.reservationsPage.success.refLabel}: {outcome.reference}
                      </p>
                      <p className="mt-2 text-xs text-slate-muted">
                        {t.reservationsPage.success.disclaimer}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center justify-center bg-navy px-5 py-2.5 text-sm font-semibold text-white rounded-sm hover:bg-navy-light transition-colors"
                  >
                    {t.reservationsPage.success.newRequest}
                  </button>
                </div>
              )}

              {outcome?.status === 'unconfigured' && (
                <div className="border border-amber-gold/40 bg-[#FBF8F1] p-7 space-y-4">
                  <div className="flex items-start gap-3">
                    <Info className="h-6 w-6 text-amber-gold-text shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-navy">
                        {t.reservationsPage.unconfigured.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                        {t.reservationsPage.unconfigured.body}
                      </p>
                      <p className="mt-2 text-xs font-medium text-navy tabular-nums">
                        {t.reservationsPage.success.refLabel}: {outcome.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={outcome.mailtoHref}
                      className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors rounded-sm"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {t.reservationsPage.unconfigured.openMailClient}
                    </a>
                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#1C6B47] px-5 py-3 text-sm font-semibold text-white hover:bg-[#165639] transition-colors rounded-sm"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {t.reservationsPage.unconfigured.openWhatsApp}
                    </a>
                    <button
                      type="button"
                      onClick={() => setOutcome(null)}
                      className="px-4 py-3 text-sm font-medium text-navy underline underline-offset-4"
                    >
                      {locale === 'pt' ? 'Editar pedido' : 'Edit inquiry'}
                    </button>
                  </div>
                </div>
              )}

              {outcome?.status === 'error' && (
                <div className="border border-red-300 bg-red-50 p-7 space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-6 w-6 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-navy">
                        {t.reservationsPage.error.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                        {t.reservationsPage.error.body}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={outcome.mailtoHref}
                      className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-white rounded-sm"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {t.reservationsPage.unconfigured.openMailClient}
                    </a>
                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#1C6B47] px-5 py-3 text-sm font-semibold text-white rounded-sm"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {t.reservationsPage.unconfigured.openWhatsApp}
                    </a>
                  </div>
                </div>
              )}

              {!outcome && (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot field for spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="res-website">{t.reservationsPage.form.honeypotLabel}</label>
                    <input
                      id="res-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteTrap}
                      onChange={(e) => setWebsiteTrap(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="sm:col-span-2">
                      <label htmlFor="res-fullname" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.reservationsPage.form.fullName} *
                      </label>
                      <input
                        id="res-fullname"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full h-11 border border-hairline bg-white px-3.5 text-sm text-navy rounded-sm focus:border-navy focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-email" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.reservationsPage.form.email} *
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-11 border border-hairline bg-white px-3.5 text-sm text-navy rounded-sm focus:border-navy focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-phone" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.reservationsPage.form.phone} *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+244 9XX XXX XXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-11 border border-hairline bg-white px-3.5 text-sm text-navy rounded-sm tabular-nums focus:border-navy focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-checkin" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.reservationsPage.form.checkIn} *
                      </label>
                      <input
                        id="res-checkin"
                        type="date"
                        required
                        min={getTodayIso()}
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full h-11 border border-hairline bg-white px-3.5 text-sm text-navy rounded-sm tabular-nums focus:border-navy focus:outline-none"
                      />
                      {errors.checkIn && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.checkIn}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-checkout" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.reservationsPage.form.checkOut} *
                      </label>
                      <input
                        id="res-checkout"
                        type="date"
                        required
                        min={checkIn || getTodayIso()}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full h-11 border border-hairline bg-white px-3.5 text-sm text-navy rounded-sm tabular-nums focus:border-navy focus:outline-none"
                      />
                      {errors.checkOut && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.checkOut}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-guests" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.reservationsPage.form.guests} *
                      </label>
                      <input
                        id="res-guests"
                        type="number"
                        min={1}
                        max={20}
                        required
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full h-11 border border-hairline bg-white px-3.5 text-sm text-navy rounded-sm tabular-nums focus:border-navy focus:outline-none"
                      />
                      {errors.guests && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.guests}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-rooms" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.reservationsPage.form.roomsCount} *
                      </label>
                      <input
                        id="res-rooms"
                        type="number"
                        min={1}
                        max={15}
                        required
                        value={roomsCount}
                        onChange={(e) => setRoomsCount(Number(e.target.value))}
                        className="w-full h-11 border border-hairline bg-white px-3.5 text-sm text-navy rounded-sm tabular-nums focus:border-navy focus:outline-none"
                      />
                      {errors.roomsCount && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.roomsCount}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="res-category" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.reservationsPage.form.category}
                      </label>
                      <select
                        id="res-category"
                        value={roomId}
                        onChange={(e) => setRoomId(e.target.value)}
                        className="w-full h-11 border border-hairline bg-white px-3.5 text-sm text-navy rounded-sm focus:border-navy focus:outline-none"
                      >
                        <option value="">{t.reservationsPage.form.categoryAny}</option>
                        {ROOM_CATEGORIES.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name[locale]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="res-notes" className="block text-xs font-semibold text-navy mb-1.5">
                        {t.reservationsPage.form.notes}
                      </label>
                      <textarea
                        id="res-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t.reservationsPage.form.notesPlaceholder}
                        className="w-full border border-hairline bg-white p-3.5 text-sm text-navy rounded-sm focus:border-navy focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-start gap-3 text-sm text-charcoal/85 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-navy rounded-sm shrink-0"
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
                    {errors.consent && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-12 items-center justify-center bg-amber-gold px-7 text-sm font-semibold text-white hover:bg-amber-gold-hover disabled:opacity-60 transition-colors rounded-sm whitespace-nowrap"
                    >
                      {submitting
                        ? t.reservationsPage.form.submitting
                        : t.reservationsPage.form.submit}
                    </button>
                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 border border-navy bg-white px-5 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-colors rounded-sm whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {t.reservationsPage.form.orWhatsApp}
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Contact Sidebar */}
            <aside className="lg:col-span-4">
              <div className="border border-hairline bg-coastal-grey p-7 space-y-6 lg:sticky lg:top-[96px]">
                <h2 className="font-serif text-2xl font-semibold text-navy">
                  {t.reservationsPage.sideCard.title}
                </h2>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-muted mb-1">
                      {t.reservationsPage.sideCard.addressLabel}
                    </p>
                    <p className="text-navy leading-relaxed">
                      {locale === 'pt' ? SITE_CONFIG.address.fullPt : SITE_CONFIG.address.fullEn}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-muted mb-1">
                      {t.reservationsPage.sideCard.phoneLabel}
                    </p>
                    <a
                      href={SITE_CONFIG.primaryContacts.telephoneHref}
                      className="inline-flex items-center gap-2 font-medium text-navy hover:text-amber-gold-text tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-amber-gold" aria-hidden="true" />
                      {SITE_CONFIG.primaryContacts.telephone}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs text-slate-muted mb-1">
                      {t.reservationsPage.sideCard.emailLabel}
                    </p>
                    <a
                      href={SITE_CONFIG.primaryContacts.emailHref}
                      className="inline-flex items-center gap-2 font-medium text-navy hover:text-amber-gold-text break-all"
                    >
                      <Mail className="h-4 w-4 text-amber-gold shrink-0" aria-hidden="true" />
                      {SITE_CONFIG.primaryContacts.email}
                    </a>
                  </div>
                </div>
                <p className="pt-4 border-t border-hairline text-xs leading-relaxed text-slate-muted">
                  {t.reservationsPage.sideCard.whatsappNote}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
