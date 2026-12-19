import { SITE_CONFIG, type Locale } from '../data/siteConfig';

export interface ReservationSubmission {
  locale: Locale;
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomsCount: number;
  roomCategory: string;
  notes: string;
  consent: boolean;
}

export interface ContactSubmission {
  locale: Locale;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

export type SubmitOutcome =
  | { status: 'sent'; reference: string }
  | { status: 'unconfigured'; reference: string; mailtoHref: string }
  | { status: 'error'; reference: string; mailtoHref: string; message: string };

function createReference(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `HE-${y}${m}${d}-${rand}`;
}

export function buildReservationMailto(data: ReservationSubmission, reference: string): string {
  const subject =
    data.locale === 'pt'
      ? `Pedido de Reserva [${reference}] — ${data.fullName}`
      : `Reservation Inquiry [${reference}] — ${data.fullName}`;

  const bodyLines =
    data.locale === 'pt'
      ? [
          `Referência do pedido: ${reference}`,
          `Data/hora: ${new Date().toISOString()}`,
          '',
          `Nome completo: ${data.fullName}`,
          `Email: ${data.email}`,
          `Telefone: ${data.phone}`,
          `Check-in: ${data.checkIn}`,
          `Check-out: ${data.checkOut}`,
          `Número de hóspedes: ${data.guests}`,
          `Número de quartos: ${data.roomsCount}`,
          `Tipologia pretendida: ${data.roomCategory}`,
          `Pedidos adicionais: ${data.notes || 'Nenhum'}`,
          '',
          'Nota: Solicito confirmação de disponibilidade e tarifas.',
        ]
      : [
          `Inquiry reference: ${reference}`,
          `Submitted at: ${new Date().toISOString()}`,
          '',
          `Full name: ${data.fullName}`,
          `Email: ${data.email}`,
          `Telephone: ${data.phone}`,
          `Check-in: ${data.checkIn}`,
          `Check-out: ${data.checkOut}`,
          `Number of guests: ${data.guests}`,
          `Number of rooms: ${data.roomsCount}`,
          `Preferred accommodation: ${data.roomCategory}`,
          `Additional requests: ${data.notes || 'None'}`,
          '',
          'Note: Please confirm room availability and rates.',
        ];

  return `mailto:${SITE_CONFIG.forms.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export function buildContactMailto(data: ContactSubmission, reference: string): string {
  const subject = `[${reference}] ${data.subject} — ${data.fullName}`;
  const body = [
    `Reference: ${reference}`,
    `Submitted at: ${new Date().toISOString()}`,
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Telephone: ${data.phone || 'N/A'}`,
    '',
    data.message,
  ].join('\n');

  return `mailto:${SITE_CONFIG.forms.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitReservationInquiry(data: ReservationSubmission): Promise<SubmitOutcome> {
  const reference = createReference();
  const mailtoHref = buildReservationMailto(data, reference);

  if (!SITE_CONFIG.forms.isConfigured) {
    return { status: 'unconfigured', reference, mailtoHref };
  }

  try {
    const response = await fetch(SITE_CONFIG.forms.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        type: 'reservation_inquiry',
        reference,
        recipient: SITE_CONFIG.forms.recipientEmail,
        submittedAt: new Date().toISOString(),
        language: data.locale,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        checkIn: data.checkIn,
        checkOut: data.checkOut,
        guests: data.guests,
        roomsCount: data.roomsCount,
        roomCategory: data.roomCategory,
        notes: data.notes,
        consent: data.consent,
        _subject: `Hotel Executivo — Pedido de Reserva [${reference}]`,
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        reference,
        mailtoHref,
        message: `HTTP ${response.status}`,
      };
    }

    return { status: 'sent', reference };
  } catch (err) {
    return {
      status: 'error',
      reference,
      mailtoHref,
      message: err instanceof Error ? err.message : 'Network error',
    };
  }
}

export async function submitContactMessage(data: ContactSubmission): Promise<SubmitOutcome> {
  const reference = createReference();
  const mailtoHref = buildContactMailto(data, reference);

  if (!SITE_CONFIG.forms.isConfigured) {
    return { status: 'unconfigured', reference, mailtoHref };
  }

  try {
    const response = await fetch(SITE_CONFIG.forms.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        type: 'contact_message',
        reference,
        recipient: SITE_CONFIG.forms.recipientEmail,
        submittedAt: new Date().toISOString(),
        language: data.locale,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
        consent: data.consent,
        _subject: `Hotel Executivo — Contacto [${reference}]: ${data.subject}`,
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        reference,
        mailtoHref,
        message: `HTTP ${response.status}`,
      };
    }

    return { status: 'sent', reference };
  } catch (err) {
    return {
      status: 'error',
      reference,
      mailtoHref,
      message: err instanceof Error ? err.message : 'Network error',
    };
  }
}
