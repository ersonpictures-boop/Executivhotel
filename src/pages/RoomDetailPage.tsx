import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Info, MessageCircle, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { findRoomBySlug, getRelatedRooms } from '../data/rooms';
import { getRoomPath, ROUTE_PATHS } from '../data/routes';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';
import { Link, useRouter } from '../lib/router';

export function RoomDetailPage() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const room = match.roomSlug ? findRoomBySlug(locale, match.roomSlug) : undefined;

  useEffect(() => {
    if (lightboxIdx === null || !room) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % room.galleryImages.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + room.galleryImages.length) % room.galleryImages.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, room]);

  if (!room) {
    return (
      <div className="pt-[68px] py-28 text-center px-5">
        <h1 className="font-serif text-4xl font-semibold text-navy">{t.common.notFoundTitle}</h1>
        <p className="mt-4 text-slate-muted">{t.common.notFoundDesc}</p>
        <Link
          to={ROUTE_PATHS.accommodation[locale]}
          className="mt-8 inline-flex items-center gap-2 bg-navy px-6 py-3 text-sm font-semibold text-white rounded-sm"
        >
          {t.accommodationPage.backToDirectory}
        </Link>
      </div>
    );
  }

  const related = getRelatedRooms(room.id);
  const specRows = [
    {
      label: t.accommodationPage.specArea,
      value: room.specs.sizeSqm ? `${room.specs.sizeSqm} m²` : t.accommodationPage.specPending,
      pending: !room.specs.sizeSqm,
    },
    {
      label: t.accommodationPage.specCapacity,
      value: room.specs.maxGuests || t.accommodationPage.specPending,
      pending: !room.specs.maxGuests,
    },
    {
      label: t.accommodationPage.specBeds,
      value: room.specs.bedConfig ? room.specs.bedConfig[locale] : t.accommodationPage.specPending,
      pending: !room.specs.bedConfig,
    },
    {
      label: t.accommodationPage.specView,
      value: room.specs.view ? room.specs.view[locale] : t.accommodationPage.specPending,
      pending: !room.specs.view,
    },
    {
      label: t.accommodationPage.specRate,
      value: room.specs.rateDisplay ? room.specs.rateDisplay[locale] : t.accommodationPage.specPending,
      pending: !room.specs.rateDisplay,
    },
  ];

  const statusLabelMap = {
    confirmed: t.accommodationPage.statusConfirmed,
    'visible-exterior': t.accommodationPage.statusExterior,
    pending: t.accommodationPage.statusPending,
  };

  return (
    <div className="pt-[68px]">
      {/* Room Hero Header */}
      <section className="bg-navy text-white pt-14 pb-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: t.common.breadcrumbsHome, to: ROUTE_PATHS.home[locale] },
              { label: t.nav.accommodation, to: ROUTE_PATHS.accommodation[locale] },
              { label: room.name[locale] },
            ]}
          />
          <p className="mt-7 text-xs font-medium tracking-wide text-amber-gold-light">
            {room.shortTagline[locale]}
          </p>
          <h1 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[1.08] max-w-3xl">
            {room.name[locale]}
          </h1>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-white/80 max-w-2xl">
            {room.shortDescription[locale]}
          </p>
        </div>
      </section>

      {/* Main Hero Photograph */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 -mt-8 lg:-mt-10">
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="block w-full text-left group cursor-zoom-in"
            aria-label={room.heroImage.alt[locale]}
          >
            <div className="aspect-[16/9] lg:aspect-[21/9] overflow-hidden bg-navy">
              <SmartImage
                src={room.heroImage.src}
                alt={room.heroImage.alt[locale]}
                loading="eager"
                className="h-full w-full object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.015]"
              />
            </div>
          </button>
          <p className="mt-3 text-xs text-slate-muted flex items-center gap-2">
            <Info className="h-3.5 w-3.5 shrink-0 text-amber-gold-text" aria-hidden="true" />
            <span>{room.heroImage.caption[locale]}</span>
          </p>
        </div>
      </section>

      {/* Room Detail Body + Sticky Reservation Summary */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-12">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-navy mb-4">
                  {locale === 'pt' ? 'Descrição' : 'Overview'}
                </h2>
                <p className="text-[16px] leading-[1.75] text-charcoal/85 max-w-[68ch]">
                  {room.fullDescription[locale]}
                </p>
              </div>

              {/* Specifications Table */}
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-5">
                  {t.accommodationPage.specsTitle}
                </h2>
                <div className="border-t border-hairline divide-y divide-hairline">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-center justify-between py-4 gap-1 text-sm"
                    >
                      <span className="text-slate-muted">{row.label}</span>
                      <span
                        className={
                          row.pending
                            ? 'text-slate-muted italic'
                            : 'font-medium text-navy tabular-nums'
                        }
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities & Verification Status */}
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-5">
                  {t.accommodationPage.amenitiesTitle}
                </h2>
                <div className="border-t border-hairline divide-y divide-hairline">
                  {room.amenities.map((amenity) => (
                    <div
                      key={amenity.label[locale]}
                      className="flex flex-col sm:flex-row sm:items-center justify-between py-3.5 gap-1 text-sm"
                    >
                      <span className="text-navy font-medium">{amenity.label[locale]}</span>
                      <span
                        className={`text-xs ${
                          amenity.status === 'confirmed'
                            ? 'text-navy font-semibold'
                            : amenity.status === 'visible-exterior'
                            ? 'text-amber-gold-text font-medium'
                            : 'text-slate-muted'
                        }`}
                      >
                        {statusLabelMap[amenity.status]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Room Reference Gallery */}
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-5">
                  {t.nav.gallery}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {room.galleryImages.map((img, idx) => (
                    <button
                      key={`${img.src}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="text-left group cursor-zoom-in"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-navy">
                        <SmartImage
                          src={img.src}
                          alt={img.alt[locale]}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <p className="mt-2 text-xs text-slate-muted">{img.caption[locale]}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Inquiry Panel */}
            <aside className="lg:col-span-4">
              <div className="border border-hairline bg-coastal-grey p-7 lg:sticky lg:top-[96px]">
                <p className="text-xs font-semibold tracking-[0.08em] text-amber-gold-text mb-2">
                  {t.common.starsLabel}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-navy leading-snug">
                  {t.accommodationPage.reserveRoomCta}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                  {t.accommodationPage.inquiryNotice}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    to={`${ROUTE_PATHS.reservations[locale]}?room=${room.id}`}
                    className="inline-flex h-12 items-center justify-center bg-amber-gold px-5 text-sm font-semibold text-white hover:bg-amber-gold-hover transition-colors rounded-sm"
                  >
                    {t.common.requestReservation}
                  </Link>
                  <a
                    href={buildWhatsAppUrl({ locale, roomName: room.name[locale] })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 border border-navy bg-white px-5 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-colors rounded-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {t.common.whatsappInquiry}
                  </a>
                </div>

                <div className="mt-6 pt-5 border-t border-hairline">
                  <Link
                    to={ROUTE_PATHS.accommodation[locale]}
                    className="inline-flex items-center gap-2 text-xs font-medium text-slate-muted hover:text-navy transition-colors"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.accommodationPage.backToDirectory}
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Accommodation */}
      <section className="bg-coastal-grey py-16 border-t border-hairline">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <h2 className="font-serif text-3xl font-semibold text-navy mb-10">
            {t.accommodationPage.relatedTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {related.map((other) => {
              const otherUrl = getRoomPath(locale, other.id);
              return (
                <article
                  key={other.id}
                  className="bg-white border border-hairline overflow-hidden group flex flex-col sm:flex-row"
                >
                  <Link to={otherUrl} className="sm:w-2/5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-navy shrink-0">
                    <SmartImage
                      src={other.heroImage.src}
                      alt={other.heroImage.alt[locale]}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-slate-muted mb-1.5">{other.shortTagline[locale]}</p>
                      <h3 className="font-serif text-2xl font-semibold text-navy leading-snug">
                        <Link to={otherUrl} className="hover:text-amber-gold-text transition-colors">
                          {other.name[locale]}
                        </Link>
                      </h3>
                    </div>
                    <Link
                      to={otherUrl}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-amber-gold-text transition-colors"
                    >
                      {t.common.viewDetails}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIdx !== null && room.galleryImages[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={room.galleryImages[lightboxIdx].alt[locale]}
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label={t.galleryPage.lightboxClose}
            className="absolute top-5 right-5 h-11 w-11 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-sm"
          >
            <X className="h-6 w-6" />
          </button>

          {room.galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + room.galleryImages.length) % room.galleryImages.length);
                }}
                aria-label={t.galleryPage.lightboxPrev}
                className="absolute left-3 sm:left-6 h-12 w-12 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-sm"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % room.galleryImages.length);
                }}
                aria-label={t.galleryPage.lightboxNext}
                className="absolute right-3 sm:right-6 h-12 w-12 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-sm"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </>
          )}

          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={room.galleryImages[lightboxIdx].src}
              alt={room.galleryImages[lightboxIdx].alt[locale]}
              className="mx-auto max-h-[78vh] w-auto object-contain"
            />
            <p className="mt-4 text-center text-sm text-white/80">
              {room.galleryImages[lightboxIdx].caption[locale]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
