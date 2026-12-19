export type Locale = 'pt' | 'en';

export interface ContactEntry {
  value: string;
  href: string;
  label: string;
  verified: boolean;
  source: 'brief-primary' | 'promotional-material';
}

export interface SiteConfig {
  brandName: string;
  classification: number;
  siteUrl: string;
  defaultLocale: Locale;
  address: {
    street: string;
    neighborhood: string;
    city: string;
    region: string;
    country: string;
    countryCode: string;
    fullPt: string;
    fullEn: string;
    googleMapsUrl: string;
  };
  primaryContacts: {
    telephone: string;
    telephoneHref: string;
    email: string;
    emailHref: string;
    whatsappNumber: string;
    whatsappConfirmed: boolean;
  };
  /**
   * Additional contacts observed in supplied promotional materials.
   * Keep `verified: false` until formally confirmed by Hotel Executivo management.
   * Do not surface unverified numbers as primary reservation channels.
   */
  secondaryContactsPendingVerification: ContactEntry[];
  /**
   * Social media URLs — intentionally empty until verified official profile URLs are supplied.
   */
  socialLinks: Array<{
    platform: string;
    url: string;
    verified: boolean;
  }>;
  forms: {
    endpoint: string;
    recipientEmail: string;
    isConfigured: boolean;
  };
  maintainer: {
    name: string;
  };
}

const envSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
const envFormEndpoint = (import.meta.env.VITE_RESERVATION_FORM_ENDPOINT as string | undefined)?.trim();
const envWhatsapp = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim();

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Hotel Executivo',
  classification: 3,
  siteUrl: envSiteUrl && envSiteUrl.length > 0 ? envSiteUrl.replace(/\/$/, '') : 'https://hexecutivo.com',
  defaultLocale: 'pt',
  address: {
    street: 'Rua Dr. Vieira Machado',
    neighborhood: 'Restinga',
    city: 'Lobito',
    region: 'Benguela',
    country: 'Angola',
    countryCode: 'AO',
    fullPt: 'Rua Dr. Vieira Machado, Restinga, Lobito, Benguela, Angola',
    fullEn: 'Rua Dr. Vieira Machado, Restinga, Lobito, Benguela Province, Angola',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Hotel+Executivo+Rua+Dr.+Vieira+Machado+Restinga+Lobito+Angola',
  },
  primaryContacts: {
    telephone: '+244 931 870 987',
    telephoneHref: 'tel:+244931870987',
    email: 'reservas@hexecutivo.com',
    emailHref: 'mailto:reservas@hexecutivo.com',
    // Uses primary supplied number until WhatsApp account confirmation is finalized
    whatsappNumber: (envWhatsapp || '244931870987').replace(/[^\d]/g, ''),
    whatsappConfirmed: Boolean(envWhatsapp),
  },
  secondaryContactsPendingVerification: [
    {
      value: '+244 925 599 159',
      href: 'tel:+244925599159',
      label: 'Promotional material line 1',
      verified: false,
      source: 'promotional-material',
    },
    {
      value: '+244 936 628 033',
      href: 'tel:+244936628033',
      label: 'Promotional material line 2',
      verified: false,
      source: 'promotional-material',
    },
    {
      value: '+244 936 628 035',
      href: 'tel:+244936628035',
      label: 'Promotional material line 3',
      verified: false,
      source: 'promotional-material',
    },
    {
      value: 'reservas@hotelexecutivo.ao',
      href: 'mailto:reservas@hotelexecutivo.ao',
      label: 'Promotional material email',
      verified: false,
      source: 'promotional-material',
    },
  ],
  socialLinks: [],
  forms: {
    endpoint: envFormEndpoint || '',
    recipientEmail: 'reservas@hexecutivo.com',
    isConfigured: Boolean(envFormEndpoint),
  },
  maintainer: {
    name: 'Erson Pictures',
  },
};

export interface WhatsAppReservationPayload {
  locale: Locale;
  roomName?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  roomsCount?: number;
  fullName?: string;
  email?: string;
  phone?: string;
  notes?: string;
}

export function buildWhatsAppUrl(payload: WhatsAppReservationPayload): string {
  const { locale, roomName, checkIn, checkOut, guests, roomsCount, fullName, email, phone, notes } = payload;

  const lines =
    locale === 'pt'
      ? [
          'Olá, Hotel Executivo. Gostaria de enviar um pedido de reserva:',
          fullName ? `• Nome: ${fullName}` : '',
          roomName ? `• Alojamento pretendido: ${roomName}` : '',
          checkIn ? `• Check-in: ${checkIn}` : '',
          checkOut ? `• Check-out: ${checkOut}` : '',
          guests ? `• Hóspedes: ${guests}` : '',
          roomsCount ? `• Quartos: ${roomsCount}` : '',
          email ? `• Email: ${email}` : '',
          phone ? `• Telefone: ${phone}` : '',
          notes ? `• Pedidos adicionais: ${notes}` : '',
          'Agradeço confirmação de disponibilidade.',
        ]
      : [
          'Hello, Hotel Executivo. I would like to submit a reservation inquiry:',
          fullName ? `• Name: ${fullName}` : '',
          roomName ? `• Preferred accommodation: ${roomName}` : '',
          checkIn ? `• Check-in: ${checkIn}` : '',
          checkOut ? `• Check-out: ${checkOut}` : '',
          guests ? `• Guests: ${guests}` : '',
          roomsCount ? `• Rooms: ${roomsCount}` : '',
          email ? `• Email: ${email}` : '',
          phone ? `• Telephone: ${phone}` : '',
          notes ? `• Additional requests: ${notes}` : '',
          'Please confirm availability.',
        ];

  const text = encodeURIComponent(lines.filter(Boolean).join('\n'));
  return `https://wa.me/${SITE_CONFIG.primaryContacts.whatsappNumber}?text=${text}`;
}
