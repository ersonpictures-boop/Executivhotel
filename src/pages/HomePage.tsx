import { useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { GALLERY_ITEMS } from '../data/gallery';
import { ROOM_CATEGORIES } from '../data/rooms';
import { getRoomPath, ROUTE_PATHS } from '../data/routes';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';
import { Link, useRouter } from '../lib/router';

function getTodayIso(): string {
  return new Date().toISOString().split('T')[0];
}

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function HomePage() {
  const { match, navigate } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  const [checkIn, setCheckIn] = useState(getTodayIso());
  const [checkOut, setCheckOut] = useState(getTomorrowIso());
  const [guests, setGuests] = useState('2');
  const [roomId, setRoomId] = useState('');

  const handleInquiryWidget = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests);
    if (roomId) params.set('room', roomId);
    navigate(`${ROUTE_PATHS.reservations[locale]}?${params.toString()}`);
  };

  const architecturalPreview = GALLERY_ITEMS.filter((g) => g.category !== 'promotional').slice(0, 4);

  return (
    <div>
      {/* 1. Full-width Hero */}
      <section className="relative min-h-[78vh] lg:min-h-[84vh] flex items-end bg-navy overflow-hidden">
        <SmartImage
          src="/assets/hotel/exterior/facade-main.jpg"
          alt={
            locale === 'pt'
              ? 'Fachada principal do Hotel Executivo na Rua Dr. Vieira Machado, Restinga, Lobito, Angola'
              : 'Main exterior facade of Hotel Executivo on Rua Dr. Vieira Machado, Restinga, Lobito, Angola'
          }
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Measured scrim for WCAG AA+ contrast across the entire lower headline band */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy/92 via-navy/50 to-navy/35"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pt-32 pb-16 lg:pb-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.12em] text-amber-gold-light mb-4">
              {t.home.heroKicker}
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-white">
              {t.home.heroTitle}
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-white/85 max-w-xl">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={ROUTE_PATHS.reservations[locale]}
                className="inline-flex items-center justify-center gap-2 bg-amber-gold px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-amber-gold-hover rounded-sm whitespace-nowrap shrink-0"
              >
                {t.home.heroPrimaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTE_PATHS.hotel[locale]}
                className="inline-flex items-center justify-center border border-white/40 bg-navy/30 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/10 rounded-sm whitespace-nowrap shrink-0"
              >
                {t.home.heroSecondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Reservation Inquiry Widget (full-width structural bar below hero) */}
      <section aria-label={t.home.widgetTitle} className="bg-white border-b border-hairline">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-8">
          <div className="mb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h2 className="font-serif text-2xl font-semibold text-navy">{t.home.widgetTitle}</h2>
            <p className="text-xs text-slate-muted">{t.home.widgetSubtitle}</p>
          </div>
          <form
            onSubmit={handleInquiryWidget}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
          >
            <div className="lg:col-span-2">
              <label htmlFor="home-checkin" className="block text-xs font-medium text-slate-muted mb-1.5">
                {t.home.widgetCheckIn}
              </label>
              <input
                id="home-checkin"
                type="date"
                value={checkIn}
                min={getTodayIso()}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full h-11 border border-hairline bg-white px-3 text-sm text-navy rounded-sm tabular-nums focus:border-navy focus:outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="home-checkout" className="block text-xs font-medium text-slate-muted mb-1.5">
                {t.home.widgetCheckOut}
              </label>
              <input
                id="home-checkout"
                type="date"
                value={checkOut}
                min={checkIn || getTodayIso()}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full h-11 border border-hairline bg-white px-3 text-sm text-navy rounded-sm tabular-nums focus:border-navy focus:outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="home-guests" className="block text-xs font-medium text-slate-muted mb-1.5">
                {t.home.widgetGuests}
              </label>
              <select
                id="home-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full h-11 border border-hairline bg-white px-3 text-sm text-navy rounded-sm tabular-nums focus:border-navy focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="home-room" className="block text-xs font-medium text-slate-muted mb-1.5">
                {t.home.widgetCategory}
              </label>
              <select
                id="home-room"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="w-full h-11 border border-hairline bg-white px-3 text-sm text-navy rounded-sm focus:border-navy focus:outline-none"
              >
                <option value="">{t.home.widgetCategoryAny}</option>
                {ROOM_CATEGORIES.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name[locale]}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <button
                type="submit"
                className="w-full h-11 bg-navy px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-navy-light rounded-sm whitespace-nowrap"
              >
                {t.home.widgetSubmit}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 3. Hotel Introduction */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.1em] text-amber-gold-text mb-3">
                {t.home.introKicker}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] text-navy max-w-xl">
                {t.home.introTitle}
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-charcoal/85 max-w-[62ch]">
                {t.home.introText}
              </p>
              <div className="mt-8">
                <Link
                  to={ROUTE_PATHS.hotel[locale]}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-amber-gold-text transition-colors group"
                >
                  <span>{t.common.learnMore}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[340px] lg:min-h-[420px] overflow-hidden bg-coastal-grey">
                <SmartImage
                  src="/assets/hotel/exterior/rooftop-beacon.jpg"
                  alt={
                    locale === 'pt'
                      ? 'Sinalética arquitetónica H na cobertura do Hotel Executivo contra o céu azul da Restinga'
                      : 'Signature H rooftop signage atop Hotel Executivo against the Restinga sky'
                  }
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* 4-column unboxed factual strip separated by subtle hairlines */}
          <div className="mt-16 pt-10 border-t border-hairline grid grid-cols-2 lg:grid-cols-4 gap-8">
            {t.home.introPoints.map((point) => (
              <div key={point.label}>
                <p className="text-xs text-slate-muted mb-1">{point.label}</p>
                <p className="font-serif text-xl sm:text-2xl font-semibold text-navy">{point.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Accommodation Categories */}
      <section className="bg-coastal-grey py-20 lg:py-24 border-y border-hairline">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.1em] text-amber-gold-text mb-3">
                {t.home.roomsKicker}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-semibold leading-[1.12] text-navy">
                {t.home.roomsTitle}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-muted">
                {t.home.roomsIntro}
              </p>
            </div>
            <Link
              to={ROUTE_PATHS.accommodation[locale]}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-amber-gold-text transition-colors whitespace-nowrap shrink-0"
            >
              {t.home.roomsViewAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROOM_CATEGORIES.map((room) => {
              const roomUrl = getRoomPath(locale, room.id);
              return (
                <article
                  key={room.id}
                  className="flex flex-col bg-white border border-hairline overflow-hidden group"
                >
                  <Link to={roomUrl} className="block aspect-[4/3] overflow-hidden bg-navy">
                    <SmartImage
                      src={room.heroImage.src}
                      alt={room.heroImage.alt[locale]}
                      className="h-full w-full object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs text-slate-muted mb-2">{room.shortTagline[locale]}</p>
                    <h3 className="font-serif text-2xl font-semibold leading-snug text-navy">
                      <Link to={roomUrl} className="hover:text-amber-gold-text transition-colors">
                        {room.name[locale]}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/80 flex-1">
                      {room.shortDescription[locale]}
                    </p>
                    <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between gap-4">
                      <Link
                        to={roomUrl}
                        className="text-sm font-semibold text-navy hover:text-amber-gold-text transition-colors inline-flex items-center gap-1.5"
                      >
                        {t.common.viewDetails}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`${ROUTE_PATHS.reservations[locale]}?room=${room.id}`}
                        className="text-xs font-semibold text-amber-gold-text hover:text-navy transition-colors whitespace-nowrap"
                      >
                        {t.common.requestReservation}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Verified Facilities & Services */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-[0.1em] text-amber-gold-text mb-3">
              {t.home.facilitiesKicker}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-semibold leading-[1.12] text-navy">
              {t.home.facilitiesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
            {t.home.facilitiesItems.map((item) => (
              <div key={item.number} className="pt-6 border-t border-hairline">
                <p className="text-xs font-semibold text-amber-gold-text tabular-nums mb-2">
                  {item.number}.
                </p>
                <h3 className="font-serif text-2xl font-semibold text-navy">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Coastal Location & Surroundings */}
      <section className="bg-coastal-grey py-20 lg:py-24 border-y border-hairline">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] overflow-hidden bg-navy">
                <SmartImage
                  src="/assets/hotel/exterior/facade-entrance.jpg"
                  alt={
                    locale === 'pt'
                      ? 'Entrada principal do Hotel Executivo na Rua Dr. Vieira Machado, Restinga, Lobito'
                      : 'Main street entrance of Hotel Executivo on Rua Dr. Vieira Machado, Restinga, Lobito'
                  }
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.1em] text-amber-gold-text mb-3">
                {t.home.locationKicker}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-semibold leading-[1.12] text-navy">
                {t.home.locationTitle}
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.7] text-charcoal/85 max-w-[60ch]">
                {t.home.locationText}
              </p>

              <div className="mt-6 flex items-start gap-2.5 text-sm text-navy">
                <MapPin className="h-4 w-4 text-amber-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{locale === 'pt' ? SITE_CONFIG.address.fullPt : SITE_CONFIG.address.fullEn}</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={ROUTE_PATHS.contact[locale]}
                  className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors rounded-sm whitespace-nowrap"
                >
                  {t.home.locationCta}
                </Link>
                <a
                  href={SITE_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-navy underline underline-offset-4 hover:text-amber-gold-text transition-colors whitespace-nowrap"
                >
                  {t.common.openInMaps}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Official Gallery Preview */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-amber-gold-text mb-3">
                {t.home.galleryKicker}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-semibold leading-[1.12] text-navy">
                {t.home.galleryTitle}
              </h2>
            </div>
            <Link
              to={ROUTE_PATHS.gallery[locale]}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-amber-gold-text transition-colors whitespace-nowrap"
            >
              {t.home.galleryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {architecturalPreview.map((item, idx) => {
              const colClass = idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <Link
                  key={item.id}
                  to={ROUTE_PATHS.gallery[locale]}
                  className={`${colClass} group relative aspect-[16/10] overflow-hidden bg-navy`}
                >
                  <SmartImage
                    src={item.src}
                    alt={item.alt[locale]}
                    className="h-full w-full object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-4 left-5 text-sm font-medium text-white">
                    {item.title[locale]}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Guest Experience & Transparent Inquiry Process */}
      <section className="bg-coastal-grey py-16 border-t border-hairline">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.1em] text-amber-gold-text mb-3">
              {t.home.guestExpKicker}
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,2.8vw,2.35rem)] font-semibold text-navy">
              {t.home.guestExpTitle}
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-charcoal/85">
              {t.home.guestExpText}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-muted border border-hairline bg-white px-4 py-3">
              {t.home.guestExpNote}
            </p>
          </div>
        </div>
      </section>

      {/* 9. Final Reservation & Contact Call to Action */}
      <section className="bg-navy text-white py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] text-amber-gold-light mb-3">
                {t.home.contactCtaKicker}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-tight text-white">
                {t.home.contactCtaTitle}
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-white/80">
                {t.home.contactCtaSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to={ROUTE_PATHS.reservations[locale]}
                className="inline-flex items-center justify-center gap-2 bg-amber-gold px-6 py-3.5 text-sm font-semibold text-white hover:bg-amber-gold-hover transition-colors rounded-sm whitespace-nowrap"
              >
                {t.home.heroPrimaryCta}
              </Link>
              <a
                href={buildWhatsAppUrl({ locale })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/35 px-5 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded-sm whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.common.whatsappInquiry}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
