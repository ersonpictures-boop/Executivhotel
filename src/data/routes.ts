import type { Locale } from './siteConfig';

export type PageKey =
  | 'home'
  | 'hotel'
  | 'accommodation'
  | 'roomDetail'
  | 'experiences'
  | 'gallery'
  | 'reservations'
  | 'contact'
  | 'privacy'
  | 'notFound';

export interface RouteMatch {
  locale: Locale;
  page: PageKey;
  roomSlug?: string;
}

export const ROUTE_PATHS: Record<Exclude<PageKey, 'roomDetail' | 'notFound'>, Record<Locale, string>> = {
  home: { pt: '/pt/', en: '/en/' },
  hotel: { pt: '/pt/o-hotel/', en: '/en/the-hotel/' },
  accommodation: { pt: '/pt/alojamento/', en: '/en/accommodation/' },
  experiences: { pt: '/pt/experiencias/', en: '/en/experiences/' },
  gallery: { pt: '/pt/galeria/', en: '/en/gallery/' },
  reservations: { pt: '/pt/reservas/', en: '/en/reservations/' },
  contact: { pt: '/pt/contactos/', en: '/en/contact/' },
  privacy: { pt: '/pt/privacidade/', en: '/en/privacy/' },
};

export interface RoomSlugPair {
  id: string;
  pt: string;
  en: string;
}

export const ROOM_SLUGS: RoomSlugPair[] = [
  { id: 'sea-view', pt: 'quarto-vista-mar', en: 'sea-view-room' },
  { id: 'balcony', pt: 'quarto-com-varanda', en: 'balcony-room' },
  { id: 'executive', pt: 'quarto-executivo', en: 'executive-room' },
];

export function normalizePathname(raw: string): string {
  const clean = raw.split('?')[0].split('#')[0] || '/';
  if (clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function matchRoute(rawPathname: string): RouteMatch {
  const path = normalizePathname(rawPathname);

  if (path === '/') {
    return { locale: 'pt', page: 'home' };
  }

  const parts = path.split('/').filter(Boolean);
  const langSegment = parts[0];

  if (langSegment !== 'pt' && langSegment !== 'en') {
    return { locale: 'pt', page: 'notFound' };
  }

  const locale: Locale = langSegment;
  if (parts.length === 1) {
    return { locale, page: 'home' };
  }

  const section = parts[1];

  if (locale === 'pt') {
    if (section === 'o-hotel' && parts.length === 2) return { locale, page: 'hotel' };
    if (section === 'alojamento' && parts.length === 2) return { locale, page: 'accommodation' };
    if (section === 'alojamento' && parts.length === 3) {
      const slug = parts[2];
      const known = ROOM_SLUGS.find((r) => r.pt === slug);
      return known ? { locale, page: 'roomDetail', roomSlug: known.pt } : { locale, page: 'notFound' };
    }
    if (section === 'experiencias' && parts.length === 2) return { locale, page: 'experiences' };
    if (section === 'galeria' && parts.length === 2) return { locale, page: 'gallery' };
    if (section === 'reservas' && parts.length === 2) return { locale, page: 'reservations' };
    if (section === 'contactos' && parts.length === 2) return { locale, page: 'contact' };
    if (section === 'privacidade' && parts.length === 2) return { locale, page: 'privacy' };
  } else {
    if (section === 'the-hotel' && parts.length === 2) return { locale, page: 'hotel' };
    if (section === 'accommodation' && parts.length === 2) return { locale, page: 'accommodation' };
    if (section === 'accommodation' && parts.length === 3) {
      const slug = parts[2];
      const known = ROOM_SLUGS.find((r) => r.en === slug);
      return known ? { locale, page: 'roomDetail', roomSlug: known.en } : { locale, page: 'notFound' };
    }
    if (section === 'experiences' && parts.length === 2) return { locale, page: 'experiences' };
    if (section === 'gallery' && parts.length === 2) return { locale, page: 'gallery' };
    if (section === 'reservations' && parts.length === 2) return { locale, page: 'reservations' };
    if (section === 'contact' && parts.length === 2) return { locale, page: 'contact' };
    if (section === 'privacy' && parts.length === 2) return { locale, page: 'privacy' };
  }

  return { locale, page: 'notFound' };
}

export function getRoomPath(locale: Locale, roomId: string): string {
  const pair = ROOM_SLUGS.find((r) => r.id === roomId);
  const slug = pair ? pair[locale] : roomId;
  return locale === 'pt' ? `/pt/alojamento/${slug}/` : `/en/accommodation/${slug}/`;
}

export function getAlternateRoute(match: RouteMatch, targetLocale: Locale): string {
  if (match.page === 'notFound') {
    return ROUTE_PATHS.home[targetLocale];
  }
  if (match.page === 'roomDetail') {
    if (match.roomSlug) {
      const pair = ROOM_SLUGS.find((r) => r[match.locale] === match.roomSlug);
      if (pair) {
        return getRoomPath(targetLocale, pair.id);
      }
    }
    return ROUTE_PATHS.accommodation[targetLocale];
  }
  return ROUTE_PATHS[match.page][targetLocale];
}
