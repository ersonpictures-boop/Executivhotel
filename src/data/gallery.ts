import type { LocalizedText } from './rooms';

export type GalleryCategory = 'all' | 'architecture' | 'exterior' | 'balconies' | 'promotional';

export interface GalleryItem {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: LocalizedText;
  alt: LocalizedText;
  caption: LocalizedText;
  aspect: 'landscape' | 'portrait' | 'square';
  sourceNote: LocalizedText;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'ext-main',
    src: '/assets/gallery/hotel-executivo-exterior.jpg',
    category: 'exterior',
    title: {
      pt: 'Fachada Principal na Restinga',
      en: 'Main Facade in Restinga',
    },
    alt: {
      pt: 'Vista completa da fachada arquitetónica branca e antracite do Hotel Executivo na Restinga, Lobito',
      en: 'Full view of Hotel Executivo’s white and charcoal architectural facade in Restinga, Lobito',
    },
    caption: {
      pt: 'Perspetiva exterior do edifício do Hotel Executivo na Rua Dr. Vieira Machado.',
      en: 'Exterior perspective of the Hotel Executivo building on Rua Dr. Vieira Machado.',
    },
    aspect: 'landscape',
    sourceNote: {
      pt: 'Fotografia oficial fornecida (recorte arquitetónico limpo)',
      en: 'Official supplied photograph (clean architectural crop)',
    },
  },
  {
    id: 'arch-rooftop',
    src: '/assets/gallery/hotel-executivo-rooftop.jpg',
    category: 'architecture',
    title: {
      pt: 'Sinalética H na Cobertura',
      en: 'Signature Rooftop H Structure',
    },
    alt: {
      pt: 'Vista de baixo para cima da estrutura metálica luminosa H no topo do Hotel Executivo sob céu azul',
      en: 'Low-angle view of the illuminated rooftop H lattice structure atop Hotel Executivo against a blue sky',
    },
    caption: {
      pt: 'Elemento identitário elevado que marca a presença do Hotel Executivo no horizonte da Restinga.',
      en: 'Elevated identity structure marking Hotel Executivo on the Restinga skyline.',
    },
    aspect: 'square',
    sourceNote: {
      pt: 'Fotografia oficial fornecida (recorte arquitetónico limpo)',
      en: 'Official supplied photograph (clean architectural crop)',
    },
  },
  {
    id: 'balc-grid',
    src: '/assets/gallery/hotel-executivo-balconies.jpg',
    category: 'balconies',
    title: {
      pt: 'Ritmo das Varandas em Vidro',
      en: 'Recessed Glass Balcony Rhythm',
    },
    alt: {
      pt: 'Pormenor das varandas embutidas com guardas de vidro e cadeiras na fachada do Hotel Executivo',
      en: 'Detail of the recessed balconies with glass balustrades and outdoor chairs on Hotel Executivo’s facade',
    },
    caption: {
      pt: 'Os pisos superiores apresentam varandas recuadas protegidas com vidro e tonalidade antracite.',
      en: 'Upper levels feature recessed balconies finished in deep charcoal with glass balustrades.',
    },
    aspect: 'landscape',
    sourceNote: {
      pt: 'Fotografia oficial fornecida (recorte de pormenor)',
      en: 'Official supplied photograph (detail crop)',
    },
  },
  {
    id: 'arch-corner',
    src: '/assets/gallery/hotel-executivo-facade-detail.jpg',
    category: 'architecture',
    title: {
      pt: 'Esquina Curva e Letreiro Vertical',
      en: 'Curved Corner & Vertical Signage',
    },
    alt: {
      pt: 'Detalhe arquitetónico da curva da fachada com as letras verticais EXECUTIVO no Hotel Executivo',
      en: 'Architectural detail of the curved corner bearing vertical EXECUTIVO lettering at Hotel Executivo',
    },
    caption: {
      pt: 'A curva da fachada integra o letreiro vertical EXECUTIVO com leitura limpa a partir da avenida.',
      en: 'The rounded facade corner carries the vertical EXECUTIVO signage visible along the street.',
    },
    aspect: 'square',
    sourceNote: {
      pt: 'Fotografia oficial fornecida (recorte de pormenor)',
      en: 'Official supplied photograph (detail crop)',
    },
  },
  {
    id: 'ext-entrance',
    src: '/assets/gallery/hotel-executivo-entrance.jpg',
    category: 'exterior',
    title: {
      pt: 'Entrada Principal e Acesso',
      en: 'Main Entrance & Street Approach',
    },
    alt: {
      pt: 'Acesso principal do Hotel Executivo ao nível da rua com letreiro luminoso e vegetação costeira',
      en: 'Street-level main entrance of Hotel Executivo with illuminated sign and coastal palms',
    },
    caption: {
      pt: 'Zona de entrada na Rua Dr. Vieira Machado, rodeada pela arquitetura típica da Restinga.',
      en: 'Main street entrance on Rua Dr. Vieira Machado framed by Restinga’s coastal architecture.',
    },
    aspect: 'landscape',
    sourceNote: {
      pt: 'Fotografia oficial fornecida (recorte de entrada)',
      en: 'Official supplied photograph (entrance crop)',
    },
  },
  {
    id: 'promo-facade',
    src: '/assets/aistudio/IMG_1711_b252f912.jpeg',
    category: 'promotional',
    title: {
      pt: 'Material Promocional — Fachada',
      en: 'Official Promotional Material — Facade',
    },
    alt: {
      pt: 'Peça promocional original do Hotel Executivo com fotografia exterior e barra dourada de contactos',
      en: 'Original Hotel Executivo promotional graphic featuring exterior photography and amber contact bar',
    },
    caption: {
      pt: 'Peça promocional original arquivada como referência visual da marca. Contactos em validação no ficheiro central.',
      en: 'Original promotional piece archived as a brand visual reference. Contact details pending verification in central config.',
    },
    aspect: 'landscape',
    sourceNote: {
      pt: 'Arquivo promocional original fornecido pelo cliente',
      en: 'Original promotional asset supplied by client',
    },
  },
  {
    id: 'promo-beacon',
    src: '/assets/aistudio/IMG_1710_004975d7.jpeg',
    category: 'promotional',
    title: {
      pt: 'Material Promocional — Cobertura e Emblema HE',
      en: 'Official Promotional Material — Rooftop & HE Crest',
    },
    alt: {
      pt: 'Peça promocional original do Hotel Executivo destacando a cobertura H e o emblema HE com louros',
      en: 'Original Hotel Executivo promotional image highlighting the rooftop H structure and HE laurel crest',
    },
    caption: {
      pt: 'Referência oficial do emblema HE com coroa de louros e da cobertura luminosa do edifício.',
      en: 'Official reference for the HE laurel crest identity and illuminated rooftop beacon.',
    },
    aspect: 'portrait',
    sourceNote: {
      pt: 'Arquivo promocional original fornecido pelo cliente',
      en: 'Original promotional asset supplied by client',
    },
  },
];
