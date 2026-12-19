import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { findRoomBySlug } from './data/rooms';
import { getAlternateRoute, ROUTE_PATHS } from './data/routes';
import { TRANSLATIONS } from './data/translations';
import { Link, RouterProvider, useRouter } from './lib/router';
import { applySeo } from './lib/seo';
import { AccommodationPage } from './pages/AccommodationPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { HotelPage } from './pages/HotelPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { RoomDetailPage } from './pages/RoomDetailPage';

function AppShell() {
  const { match, pathname } = useRouter();
  const locale = match.locale;
  const t = TRANSLATIONS[locale];

  useEffect(() => {
    const ptAlt = getAlternateRoute(match, 'pt');
    const enAlt = getAlternateRoute(match, 'en');

    if (match.page === 'roomDetail' && match.roomSlug) {
      const room = findRoomBySlug(locale, match.roomSlug);
      if (room) {
        applySeo({
          locale,
          title: room.seo.title[locale],
          description: room.seo.description[locale],
          canonicalPath: pathname,
          alternatePaths: { pt: ptAlt, en: enAlt },
          ogImage: room.heroImage.src,
          ogImageAlt: room.heroImage.alt[locale],
          breadcrumbs: [
            { name: t.common.breadcrumbsHome, url: ROUTE_PATHS.home[locale] },
            { name: t.nav.accommodation, url: ROUTE_PATHS.accommodation[locale] },
            { name: room.name[locale], url: pathname },
          ],
          imageObjects: room.galleryImages.map((img) => ({
            url: img.src,
            caption: img.caption[locale],
          })),
        });
        return;
      }
    }

    const seoKey =
      match.page === 'hotel' ||
      match.page === 'accommodation' ||
      match.page === 'experiences' ||
      match.page === 'gallery' ||
      match.page === 'reservations' ||
      match.page === 'contact' ||
      match.page === 'privacy'
        ? match.page
        : 'home';

    const pageSeo = t.seo[seoKey];

    const breadcrumbs =
      match.page === 'home' || match.page === 'notFound'
        ? []
        : [
            { name: t.common.breadcrumbsHome, url: ROUTE_PATHS.home[locale] },
            {
              name:
                match.page === 'hotel'
                  ? t.nav.hotel
                  : match.page === 'accommodation'
                  ? t.nav.accommodation
                  : match.page === 'experiences'
                  ? t.nav.experiences
                  : match.page === 'gallery'
                  ? t.nav.gallery
                  : match.page === 'reservations'
                  ? t.nav.reserve
                  : match.page === 'contact'
                  ? t.nav.contact
                  : t.common.readPrivacy,
              url: pathname,
            },
          ];

    applySeo({
      locale,
      title: pageSeo.title,
      description: pageSeo.description,
      canonicalPath: match.page === 'notFound' ? ROUTE_PATHS.home[locale] : pathname,
      alternatePaths: { pt: ptAlt, en: enAlt },
      breadcrumbs,
    });
  }, [match, pathname, locale, t]);

  const renderPage = () => {
    switch (match.page) {
      case 'home':
        return <HomePage />;
      case 'hotel':
        return <HotelPage />;
      case 'accommodation':
        return <AccommodationPage />;
      case 'roomDetail':
        return <RoomDetailPage />;
      case 'experiences':
        return <ExperiencesPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'reservations':
        return <ReservationsPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyPage />;
      default:
        return (
          <div className="pt-[68px] py-28 px-5 text-center max-w-xl mx-auto">
            <h1 className="font-serif text-4xl font-semibold text-navy">{t.common.notFoundTitle}</h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-muted">{t.common.notFoundDesc}</p>
            <Link
              to={ROUTE_PATHS.home[locale]}
              className="mt-8 inline-flex items-center justify-center bg-navy px-6 py-3 text-sm font-semibold text-white rounded-sm hover:bg-navy-light transition-colors"
            >
              {t.common.backHome}
            </Link>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal">
      <Header />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
