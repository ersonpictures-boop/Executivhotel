import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Info, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/gallery';
import { ROUTE_PATHS } from '../data/routes';
import { TRANSLATIONS } from '../data/translations';
import { useRouter } from '../lib/router';

export function GalleryPage() {
  const { match } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  const [category, setCategory] = useState<GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(
    () => (category === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === category)),
    [category]
  );

  useEffect(() => {
    setLightboxIdx(null);
  }, [category]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const filterKeys: GalleryCategory[] = ['all', 'exterior', 'architecture', 'balconies', 'promotional'];

  return (
    <div className="pt-[68px]">
      <section className="bg-navy text-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: t.common.breadcrumbsHome, to: ROUTE_PATHS.home[locale] },
              { label: t.nav.gallery },
            ]}
          />
          <p className="mt-8 text-xs font-semibold tracking-[0.12em] text-amber-gold-light">
            {t.galleryPage.kicker}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] max-w-3xl">
            {t.galleryPage.title}
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-white/80 max-w-2xl">
            {t.galleryPage.lead}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label={locale === 'pt' ? 'Filtrar galeria por categoria' : 'Filter gallery by category'}
            className="flex flex-wrap items-center gap-2 border-b border-hairline pb-5 mb-10"
          >
            {filterKeys.map((key) => {
              const active = category === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-navy text-white'
                      : 'bg-coastal-grey text-charcoal hover:bg-hairline'
                  }`}
                >
                  {t.galleryPage.categories[key]}
                </button>
              );
            })}
          </div>

          {/* Responsive photo grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((item, idx) => (
              <figure key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="block w-full aspect-[4/3] overflow-hidden bg-navy cursor-zoom-in text-left"
                  aria-label={`${item.title[locale]} — ${item.caption[locale]}`}
                >
                  <SmartImage
                    src={item.src}
                    alt={item.alt[locale]}
                    className="h-full w-full object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="pt-3.5">
                  <p className="text-xs text-slate-muted mb-1">
                    {t.galleryPage.categories[item.category]}
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-navy leading-snug">
                    {item.title[locale]}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                    {item.caption[locale]}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Pending interior photography notice */}
          <div className="mt-16 border border-hairline bg-coastal-grey p-6 sm:p-8 flex items-start gap-3.5">
            <Info className="h-5 w-5 text-amber-gold-text shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy">
                {t.galleryPage.pendingSectionTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted max-w-3xl">
                {t.galleryPage.pendingSectionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Full-Screen Lightbox */}
      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIdx].title[locale]}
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

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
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
                  setLightboxIdx((lightboxIdx + 1) % filtered.length);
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
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].alt[locale]}
              className="mx-auto max-h-[76vh] w-auto object-contain"
            />
            <div className="mt-4 text-center">
              <p className="font-serif text-xl text-white">
                {filtered[lightboxIdx].title[locale]}
              </p>
              <p className="mt-1 text-sm text-white/75">
                {filtered[lightboxIdx].caption[locale]}
              </p>
              <p className="mt-1.5 text-xs text-white/55 tabular-nums">
                {lightboxIdx + 1} / {filtered.length} · {filtered[lightboxIdx].sourceNote[locale]}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
