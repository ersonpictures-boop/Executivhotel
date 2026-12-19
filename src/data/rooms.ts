import type { Locale } from './siteConfig';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface RoomAmenity {
  label: LocalizedText;
  status: 'confirmed' | 'visible-exterior' | 'pending';
}

export interface RoomCategory {
  id: 'sea-view' | 'balcony' | 'executive';
  slug: { pt: string; en: string };
  verificationState: 'pending-full-confirmation';
  name: LocalizedText;
  shortTagline: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  highlights: { pt: string[]; en: string[] };
  amenities: RoomAmenity[];
  /**
   * Unconfirmed specifications are intentionally null so the UI never displays fabricated numbers.
   * Populate these fields once formally verified by Hotel Executivo.
   */
  specs: {
    sizeSqm: string | null;
    maxGuests: string | null;
    bedConfig: LocalizedText | null;
    view: LocalizedText | null;
    rateDisplay: LocalizedText | null;
  };
  /**
   * Official exterior crops are used cleanly where relevant until room interior photography is supplied.
   */
  heroImage: {
    src: string;
    alt: LocalizedText;
    isExteriorReference: boolean;
    caption: LocalizedText;
  };
  galleryImages: Array<{
    src: string;
    alt: LocalizedText;
    isExteriorReference: boolean;
    caption: LocalizedText;
  }>;
  seo: {
    title: LocalizedText;
    description: LocalizedText;
  };
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'sea-view',
    slug: {
      pt: 'quarto-vista-mar',
      en: 'sea-view-room',
    },
    verificationState: 'pending-full-confirmation',
    name: {
      pt: 'Acomodação com Referência a Vista Mar',
      en: 'Sea-View Accommodation',
    },
    shortTagline: {
      pt: 'Orientação costeira · Categoria em confirmação',
      en: 'Coastal orientation · Category pending confirmation',
    },
    shortDescription: {
      pt: 'Acomodação associada às referências de vista mar do Hotel Executivo na Restinga, Lobito. Configuração final, dimensão e fotografias de interior em validação.',
      en: 'Accommodation aligned with Hotel Executivo’s sea-view references in Restinga, Lobito. Final room layout, dimensions, and interior photography pending confirmation.',
    },
    fullDescription: {
      pt: 'Situado na península da Restinga, próximo da praia e da Baía do Lobito, o Hotel Executivo dispõe de alojamentos com referência a vista mar. A presente página apresenta a estrutura dedicada a esta tipologia; os dados técnicos finais (área exata, disposição de camas, lotação máxima, tarifa e fotografias de interior) serão atualizados após confirmação oficial pela administração da unidade.',
      en: 'Set on the Restinga peninsula near the beach and Lobito Bay, Hotel Executivo features accommodation referenced with sea views. This dedicated page holds the full profile for this category; exact technical specifications (floor area, bed configuration, maximum capacity, rates, and interior photography) will be published upon official confirmation from hotel management.',
    },
    highlights: {
      pt: [
        'Proximidade à praia e à Baía do Lobito',
        'Acesso à internet disponível na unidade',
        'Varandas exteriores visíveis na fachada principal',
      ],
      en: [
        'Proximity to the beach and Lobito Bay',
        'Internet access available at the property',
        'Recessed exterior balconies visible on the main facade',
      ],
    },
    amenities: [
      { label: { pt: 'Acesso à internet', en: 'Internet access' }, status: 'confirmed' },
      { label: { pt: 'Apoio ao hóspede', en: 'Guest support services' }, status: 'confirmed' },
      { label: { pt: 'Referência a vista mar', en: 'Sea-view reference' }, status: 'confirmed' },
      { label: { pt: 'Varanda com guarda em vidro (fachada)', en: 'Glass-railed balcony (exterior)' }, status: 'visible-exterior' },
      { label: { pt: 'Ar condicionado (unidade exterior visível)', en: 'Air conditioning (exterior unit visible)' }, status: 'visible-exterior' },
      { label: { pt: 'Configuração de cama e casa de banho', en: 'Bed & bathroom specification' }, status: 'pending' },
    ],
    specs: {
      sizeSqm: null,
      maxGuests: null,
      bedConfig: null,
      view: {
        pt: 'Referência a vista mar (confirmar pisos e orientação exata)',
        en: 'Sea-view reference (confirm exact floors and orientation)',
      },
      rateDisplay: null,
    },
    heroImage: {
      src: '/assets/hotel/exterior/facade-balconies.jpg',
      alt: {
        pt: 'Fachada do Hotel Executivo com varandas em vidro na Restinga, Lobito',
        en: 'Hotel Executivo facade showing recessed glass balconies in Restinga, Lobito',
      },
      isExteriorReference: true,
      caption: {
        pt: 'Referência arquitetónica exterior. Fotografias oficiais do interior aguardam envio pela unidade.',
        en: 'Exterior architectural reference. Official interior photographs are pending supply from the hotel.',
      },
    },
    galleryImages: [
      {
        src: '/assets/hotel/exterior/facade-balconies.jpg',
        alt: {
          pt: 'Detalhe das varandas do Hotel Executivo na Restinga, Lobito',
          en: 'Detail of Hotel Executivo balconies in Restinga, Lobito',
        },
        isExteriorReference: true,
        caption: {
          pt: 'Varandas exteriores com guarda em vidro e cadeiras visíveis na fachada principal.',
          en: 'Exterior glass-railed balconies with seating visible along the main facade.',
        },
      },
      {
        src: '/assets/hotel/exterior/facade-main.jpg',
        alt: {
          pt: 'Vista geral exterior do Hotel Executivo no Lobito',
          en: 'Full exterior view of Hotel Executivo in Lobito',
        },
        isExteriorReference: true,
        caption: {
          pt: 'Edifício principal do Hotel Executivo na Rua Dr. Vieira Machado.',
          en: 'Main Hotel Executivo building on Rua Dr. Vieira Machado.',
        },
      },
    ],
    seo: {
      title: {
        pt: 'Alojamento Vista Mar | Hotel Executivo Lobito',
        en: 'Sea-View Accommodation | Hotel Executivo Lobito',
      },
      description: {
        pt: 'Conheça a acomodação com referência a vista mar no Hotel Executivo, na Restinga, Lobito, Angola. Envie o seu pedido de reserva.',
        en: 'Explore sea-view accommodation at Hotel Executivo in Restinga, Lobito, Angola. Submit a direct reservation inquiry.',
      },
    },
  },
  {
    id: 'balcony',
    slug: {
      pt: 'quarto-com-varanda',
      en: 'balcony-room',
    },
    verificationState: 'pending-full-confirmation',
    name: {
      pt: 'Acomodação com Varanda Privativa',
      en: 'Private Balcony Accommodation',
    },
    shortTagline: {
      pt: 'Arquitetura costeira · Especificações em confirmação',
      en: 'Coastal architecture · Specifications pending confirmation',
    },
    shortDescription: {
      pt: 'Quartos voltados para as varandas embutidas visíveis na fachada principal do Hotel Executivo. Nomenclatura comercial, dimensão e interiores em confirmação.',
      en: 'Rooms opening onto the recessed balconies visible across Hotel Executivo’s main facade. Commercial category name, size, and interiors pending confirmation.',
    },
    fullDescription: {
      pt: 'A fachada arquitetónica do Hotel Executivo é marcada pela sua grelha simétrica de varandas recuadas com guarda em vidro e espaço para duas cadeiras. Esta página apresenta a ficha estruturada para os alojamentos com varanda; a lista definitiva de categorias, dimensões, lotação e fotografias interiores será inserida assim que confirmada pela equipa do hotel.',
      en: 'Hotel Executivo’s architectural facade is defined by its symmetrical grid of recessed balconies with glass balustrades and seating. This page provides the structured profile for balcony accommodation; the final category naming, floor areas, capacities, and interior photographs will be updated once confirmed by hotel management.',
    },
    highlights: {
      pt: [
        'Varandas embutidas com proteção em vidro',
        'Acesso à internet e apoio ao hóspede',
        'Localização na Rua Dr. Vieira Machado, Restinga',
      ],
      en: [
        'Recessed balconies with glass balustrades',
        'Internet access and guest support services',
        'Located on Rua Dr. Vieira Machado, Restinga',
      ],
    },
    amenities: [
      { label: { pt: 'Acesso à internet', en: 'Internet access' }, status: 'confirmed' },
      { label: { pt: 'Apoio ao hóspede', en: 'Guest support services' }, status: 'confirmed' },
      { label: { pt: 'Varanda recuada com cadeiras (fachada)', en: 'Recessed balcony with seating (exterior)' }, status: 'visible-exterior' },
      { label: { pt: 'Ar condicionado (unidade exterior visível)', en: 'Air conditioning (exterior unit visible)' }, status: 'visible-exterior' },
      { label: { pt: 'Tipologia de camas e dimensão exata', en: 'Bed configuration & exact floor area' }, status: 'pending' },
    ],
    specs: {
      sizeSqm: null,
      maxGuests: null,
      bedConfig: null,
      view: {
        pt: 'Rua Dr. Vieira Machado / envolvente da Restinga (confirmar por quarto)',
        en: 'Rua Dr. Vieira Machado / Restinga surroundings (confirm per room)',
      },
      rateDisplay: null,
    },
    heroImage: {
      src: '/assets/hotel/exterior/facade-signage.jpg',
      alt: {
        pt: 'Detalhe arquitetónico da fachada vertical EXECUTIVO e varandas do hotel',
        en: 'Architectural detail of the vertical EXECUTIVO facade and hotel balconies',
      },
      isExteriorReference: true,
      caption: {
        pt: 'Referência arquitetónica exterior. Fotografias oficiais do interior aguardam envio pela unidade.',
        en: 'Exterior architectural reference. Official interior photographs are pending supply from the hotel.',
      },
    },
    galleryImages: [
      {
        src: '/assets/hotel/exterior/facade-signage.jpg',
        alt: {
          pt: 'Sinalética vertical EXECUTIVO e varandas embutidas',
          en: 'Vertical EXECUTIVO signage and recessed balconies',
        },
        isExteriorReference: true,
        caption: {
          pt: 'Pormenor da esquina arredondada e varandas recuadas do edifício.',
          en: 'Detail of the rounded architectural corner and recessed balconies.',
        },
      },
      {
        src: '/assets/hotel/exterior/facade-balconies.jpg',
        alt: {
          pt: 'Alinhamento das varandas do Hotel Executivo',
          en: 'Alignment of Hotel Executivo balconies',
        },
        isExteriorReference: true,
        caption: {
          pt: 'Composição exterior das varandas dos pisos superiores.',
          en: 'Exterior composition of upper-floor balconies.',
        },
      },
    ],
    seo: {
      title: {
        pt: 'Acomodação com Varanda | Hotel Executivo Lobito',
        en: 'Balcony Accommodation | Hotel Executivo Lobito',
      },
      description: {
        pt: 'Consulte informações sobre as acomodações com varanda do Hotel Executivo na Restinga, Lobito. Peça disponibilidade por email ou WhatsApp.',
        en: 'View balcony accommodation details at Hotel Executivo in Restinga, Lobito. Request availability by email or WhatsApp.',
      },
    },
  },
  {
    id: 'executive',
    slug: {
      pt: 'quarto-executivo',
      en: 'executive-room',
    },
    verificationState: 'pending-full-confirmation',
    name: {
      pt: 'Alojamento para Viagens de Negócios e Lazer',
      en: 'Business & Leisure Accommodation',
    },
    shortTagline: {
      pt: 'Perfil corporativo · Ficha técnica em confirmação',
      en: 'Corporate profile · Specifications pending confirmation',
    },
    shortDescription: {
      pt: 'Solução de alojamento orientada para profissionais, delegações e visitantes que procuram uma estadia confortável no Lobito. Dados oficiais em confirmação.',
      en: 'Accommodation suited to business travellers, delegations, and visitors seeking comfortable lodging in Lobito. Official category details pending confirmation.',
    },
    fullDescription: {
      pt: 'O Hotel Executivo acolhe viajantes de negócios, turistas e visitantes de passagem por Benguela e Lobito. Esta página reúne os campos estruturados para a categoria executiva/padrão da unidade; assim que a direção confirmar o nome comercial definitivo, número de camas, área, serviços incluídos e fotografias reais do interior, todos os dados serão publicados aqui sem alterações de endereço web.',
      en: 'Hotel Executivo welcomes business travellers, tourists, and visitors travelling through Lobito and Benguela Province. This page provides the structured template for the hotel’s standard/executive category; once management confirms the official room title, bed arrangement, floor area, included services, and authentic interior photography, they will be published directly to this URL.',
    },
    highlights: {
      pt: [
        'Ambiente adequado para estadias profissionais e turísticas',
        'Acesso à internet e suporte ao hóspede',
        'Acesso direto à zona da Restinga e proximidade à Baía do Lobito',
      ],
      en: [
        'Suited to corporate and leisure stays in Lobito',
        'Internet access and guest support services',
        'Direct access to Restinga and proximity to Lobito Bay',
      ],
    },
    amenities: [
      { label: { pt: 'Acesso à internet', en: 'Internet access' }, status: 'confirmed' },
      { label: { pt: 'Apoio ao hóspede', en: 'Guest support services' }, status: 'confirmed' },
      { label: { pt: 'Entrada principal na Rua Dr. Vieira Machado', en: 'Main entrance on Rua Dr. Vieira Machado' }, status: 'visible-exterior' },
      { label: { pt: 'Mesa de trabalho, televisão e roupa de cama', en: 'Work desk, TV & bedding specs' }, status: 'pending' },
      { label: { pt: 'Capacidade e dimensão exatas', en: 'Exact capacity & room dimensions' }, status: 'pending' },
    ],
    specs: {
      sizeSqm: null,
      maxGuests: null,
      bedConfig: null,
      view: null,
      rateDisplay: null,
    },
    heroImage: {
      src: '/assets/hotel/exterior/facade-entrance.jpg',
      alt: {
        pt: 'Entrada principal e fachada lateral do Hotel Executivo no Lobito',
        en: 'Main entrance and side facade of Hotel Executivo in Lobito',
      },
      isExteriorReference: true,
      caption: {
        pt: 'Referência arquitetónica exterior. Fotografias oficiais do interior aguardam envio pela unidade.',
        en: 'Exterior architectural reference. Official interior photographs are pending supply from the hotel.',
      },
    },
    galleryImages: [
      {
        src: '/assets/hotel/exterior/facade-entrance.jpg',
        alt: {
          pt: 'Entrada principal do Hotel Executivo na Rua Dr. Vieira Machado',
          en: 'Main entrance of Hotel Executivo on Rua Dr. Vieira Machado',
        },
        isExteriorReference: true,
        caption: {
          pt: 'Acesso principal do Hotel Executivo na Restinga, Lobito.',
          en: 'Main entrance of Hotel Executivo in Restinga, Lobito.',
        },
      },
      {
        src: '/assets/hotel/exterior/rooftop-beacon.jpg',
        alt: {
          pt: 'Sinalética luminosa H no topo do Hotel Executivo',
          en: 'Signature H rooftop sign atop Hotel Executivo',
        },
        isExteriorReference: true,
        caption: {
          pt: 'Estrutura de sinalização no topo do edifício Hotel Executivo.',
          en: 'Signature rooftop signage structure above Hotel Executivo.',
        },
      },
    ],
    seo: {
      title: {
        pt: 'Alojamento Executivo e Negócios | Hotel Executivo Lobito',
        en: 'Executive & Business Accommodation | Hotel Executivo Lobito',
      },
      description: {
        pt: 'Alojamento para viagens de negócios e lazer no Hotel Executivo, Lobito, Benguela. Contacte a receção para verificar disponibilidade.',
        en: 'Business and leisure accommodation at Hotel Executivo in Lobito, Benguela. Contact reception to check room availability.',
      },
    },
  },
];

export function findRoomBySlug(locale: Locale, slug: string): RoomCategory | undefined {
  return ROOM_CATEGORIES.find((room) => room.slug[locale] === slug);
}

export function getRelatedRooms(currentId: string): RoomCategory[] {
  return ROOM_CATEGORIES.filter((room) => room.id !== currentId);
}
