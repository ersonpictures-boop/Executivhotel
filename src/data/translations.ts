import type { Locale } from './siteConfig';

export const TRANSLATIONS = {
  pt: {
    htmlLang: 'pt-AO',
    localeName: 'PT',
    nav: {
      home: 'Início',
      hotel: 'O Hotel',
      accommodation: 'Alojamento',
      experiences: 'Experiências',
      gallery: 'Galeria',
      contact: 'Contactos',
      reserve: 'Reservar',
      menuOpen: 'Abrir menu de navegação',
      menuClose: 'Fechar menu de navegação',
    },
    common: {
      breadcrumbsHome: 'Início',
      viewDetails: 'Ver detalhes',
      requestReservation: 'Pedir reserva',
      whatsappInquiry: 'Reservar via WhatsApp',
      whatsappFloatLabel: 'Falar no WhatsApp',
      pendingConfirmation: 'Em confirmação',
      pendingInteriorPhoto: 'Fotografia interior oficial pendente de envio pela unidade',
      exteriorReferenceTag: 'Referência exterior oficial',
      openInMaps: 'Abrir localização no Google Maps',
      callNow: 'Ligar agora',
      sendEmail: 'Enviar email',
      readPrivacy: 'Política de Privacidade',
      notFoundTitle: 'Página não encontrada',
      notFoundDesc: 'O endereço solicitado não existe ou foi movido. Utilize a navegação principal para regressar ao Hotel Executivo.',
      backHome: 'Voltar à página inicial',
      learnMore: 'Saber mais',
      starsLabel: 'Hotel de 3 estrelas',
      locationLabel: 'Restinga, Lobito · Angola',
    },
    seo: {
      home: {
        title: 'Hotel Executivo — Hotel na Restinga, Lobito, Angola',
        description:
          'Hotel Executivo, hotel de 3 estrelas na Rua Dr. Vieira Machado, Restinga, Lobito. Conforto junto à Baía do Lobito para viagens de negócios e lazer.',
      },
      hotel: {
        title: 'O Hotel | Hotel Executivo na Restinga, Lobito',
        description:
          'Conheça a identidade arquitetónica, localização costeira na Restinga e serviços de apoio ao hóspede do Hotel Executivo no Lobito, Benguela.',
      },
      accommodation: {
        title: 'Alojamento e Quartos | Hotel Executivo Lobito',
        description:
          'Explore as tipologias de alojamento do Hotel Executivo no Lobito, Angola, incluindo referências a vista mar e varandas privativas.',
      },
      experiences: {
        title: 'Experiências e Facilidades | Hotel Executivo Lobito',
        description:
          'Localização junto à praia e à Baía do Lobito, acesso à internet e apoio ao hóspede no Hotel Executivo, Benguela, Angola.',
      },
      gallery: {
        title: 'Galeria Fotográfica | Hotel Executivo Lobito',
        description:
          'Fotografias oficiais da arquitetura, varandas e fachada do Hotel Executivo na Restinga, Lobito, Angola.',
      },
      reservations: {
        title: 'Pedidos de Reserva | Hotel Executivo Lobito',
        description:
          'Submeta o seu pedido de reserva no Hotel Executivo, Lobito. A equipa responde por email ou WhatsApp após confirmar disponibilidade.',
      },
      contact: {
        title: 'Contactos e Localização | Hotel Executivo Lobito',
        description:
          'Rua Dr. Vieira Machado, Restinga, Lobito, Benguela. Telefone +244 931 870 987 e email reservas@hexecutivo.com.',
      },
      privacy: {
        title: 'Política de Privacidade | Hotel Executivo Lobito',
        description:
          'Informação sobre o tratamento e encaminhamento dos dados submetidos nos pedidos de reserva e contacto do Hotel Executivo.',
      },
    },
    home: {
      heroKicker: 'Restinga, Lobito · Benguela, Angola',
      heroTitle: 'Hospitalidade costeira no coração da Restinga',
      heroSubtitle:
        'Hotel de 3 estrelas situado na Rua Dr. Vieira Machado, junto à praia e à Baía do Lobito. Conforto, discrição e acesso prático para estadias de negócios e turismo.',
      heroPrimaryCta: 'Enviar pedido de reserva',
      heroSecondaryCta: 'Explorar o hotel',
      widgetTitle: 'Consultar disponibilidade',
      widgetSubtitle: 'Pedido direto por email ou WhatsApp',
      widgetCheckIn: 'Check-in',
      widgetCheckOut: 'Check-out',
      widgetGuests: 'Hóspedes',
      widgetCategory: 'Tipologia pretendida',
      widgetCategoryAny: 'Qualquer tipologia disponível',
      widgetSubmit: 'Continuar pedido',
      introKicker: 'Apresentação',
      introTitle: 'Um refúgio urbano e costeiro para quem visita o Lobito',
      introText:
        'O Hotel Executivo combina uma arquitetura contemporânea de fachada clara e antracite com uma localização privilegiada na península da Restinga. Pensado para viajantes corporativos, visitantes em trânsito e turistas que procuram uma estadia tranquila em Benguela, o hotel privilegia a proximidade à costa, o acesso à internet e um acompanhamento atencioso ao hóspede.',
      introPoints: [
        { label: 'Classificação', value: '3 estrelas' },
        { label: 'Localização', value: 'Restinga, Lobito' },
        { label: 'Envolvente', value: 'Próximo da praia e baía' },
        { label: 'Apoio', value: 'PT / EN · Email e WhatsApp' },
      ],
      roomsKicker: 'Alojamento',
      roomsTitle: 'Tipologias de estadia',
      roomsIntro:
        'Cada tipologia dispõe de página dedicada. Como os detalhes finais de nome comercial, áreas, lotação e fotografias interiores estão em fase de validação pela unidade, apresentamos apenas informação verificada e referências arquitetónicas oficiais.',
      roomsViewAll: 'Ver todo o alojamento',
      facilitiesKicker: 'Facilidades verificadas',
      facilitiesTitle: 'O essencial para uma estadia confortável',
      facilitiesItems: [
        {
          number: '01',
          title: 'Proximidade à praia e à Baía do Lobito',
          description:
            'Localizado na Restinga, o hotel permite fácil acesso à linha de costa e às principais vias da cidade do Lobito.',
        },
        {
          number: '02',
          title: 'Acesso à internet',
          description:
            'Ligação à internet disponível para apoiar estadias de trabalho, reuniões à distância e comunicação durante a viagem.',
        },
        {
          number: '03',
          title: 'Quartos com referência a vista mar',
          description:
            'A unidade dispõe de alojamentos associados a vista mar e pisos superiores com varandas embutidas visíveis na fachada.',
        },
        {
          number: '04',
          title: 'Apoio ao hóspede',
          description:
            'Atendimento dedicado para esclarecimento de pedidos de reserva, chegada e informação local através dos contactos oficiais.',
        },
      ],
      locationKicker: 'Localização e envolvente',
      locationTitle: 'Rua Dr. Vieira Machado, Restinga',
      locationText:
        'A Restinga é um dos endereços mais reconhecíveis do Lobito, estendendo-se entre as águas calmas da baía e o oceano Atlântico. A partir do Hotel Executivo, o acesso às zonas costeiras, serviços urbanos e principais artérias da província de Benguela é direto e intuitivo.',
      locationCta: 'Ver localização e contactos',
      galleryKicker: 'Arquitetura e presença',
      galleryTitle: 'Registo fotográfico oficial',
      galleryCta: 'Abrir galeria completa',
      guestExpKicker: 'Compromisso de hospitalidade',
      guestExpTitle: 'Comunicação transparente desde o primeiro contacto',
      guestExpText:
        'Todos os pedidos enviados através do site ou do WhatsApp são encaminhados diretamente para a receção do Hotel Executivo. A confirmação de datas, disponibilidade e tarifas é realizada de forma direta pela equipa da unidade, sem intermediários.',
      guestExpNote:
        'Nota: O envio de um pedido online ou mensagem de WhatsApp não confirma automaticamente uma reserva. A equipa do hotel responderá com a disponibilidade atualizada.',
      contactCtaKicker: 'Reservas diretas',
      contactCtaTitle: 'Planeie a sua próxima estadia no Lobito',
      contactCtaSubtitle:
        'Envie as datas pretendidas e receba retorno direto da equipa de reservas do Hotel Executivo.',
    },
    hotelPage: {
      kicker: 'O Hotel',
      title: 'Arquitetura contemporânea na península da Restinga',
      lead:
        'O Hotel Executivo é um hotel de 3 estrelas localizado na Rua Dr. Vieira Machado, Restinga, Lobito, província de Benguela, Angola.',
      institutionalTitle: 'Identidade institucional',
      institutionalBody: [
        'Concepcionado para acolher viajantes de negócios, visitantes regionais e turistas, o Hotel Executivo oferece alojamento confortável num dos pontos mais característicos do litoral angolano.',
        'Este portal digital reúne apenas factos confirmados pela unidade e fotografias oficiais fornecidas para o projeto. Não são publicados dados históricos não verificados, prémios fictícios ou serviços por confirmar.',
      ],
      architectureTitle: 'Linguagem arquitetónica',
      architectureBody:
        'O edifício distingue-se pelo contraste entre o reboco branco e os recuos em tom antracite escuro. A esquina arredondada integra o letreiro vertical EXECUTIVO, enquanto os quatro pisos superiores desenham uma grelha regular de varandas protegidas por guarda-corpos em vidro. No topo, a estrutura metálica iluminada com as iniciais H assinala a localização do hotel no horizonte da Restinga.',
      philosophyTitle: 'Princípios de hospitalidade',
      philosophyItems: [
        {
          title: 'Clareza e rigor',
          description: 'Informação rigorosa sobre localização, contactos oficiais e serviços confirmados antes da chegada.',
        },
        {
          title: 'Acolhimento prático',
          description: 'Comunicação acessível em português e inglês por telefone, email ou WhatsApp.',
        },
        {
          title: 'Localização costeira',
          description: 'Inserção privilegiada junto à praia e à Baía do Lobito para equilibrar trabalho e descanso.',
        },
      ],
    },
    accommodationPage: {
      kicker: 'Alojamento',
      title: 'Categorias de alojamento no Hotel Executivo',
      lead:
        'Explore a estrutura de páginas individuais de alojamento. Todas as fichas apresentam informação transparente e assinalam com clareza os dados técnicos que aguardam confirmação oficial.',
      noticeTitle: 'Nota de transparência editorial',
      noticeText:
        'De forma a garantir rigor factual, não inventamos preços, dimensões em metros quadrados, lotações ou categorias comerciais. Os campos ainda por confirmar estão assinalados diretamente em cada ficha até à validação final pela gestão do hotel.',
      specsTitle: 'Especificações',
      specArea: 'Área aproximada',
      specCapacity: 'Lotação máxima',
      specBeds: 'Configuração de camas',
      specView: 'Vista',
      specRate: 'Tarifa indicativa',
      specPending: 'A confirmar pela unidade',
      amenitiesTitle: 'Comodidades e estado de verificação',
      statusConfirmed: 'Confirmado',
      statusExterior: 'Visível na fachada',
      statusPending: 'Por confirmar',
      relatedTitle: 'Outras tipologias',
      reserveRoomCta: 'Pedir reserva para esta tipologia',
      inquiryNotice:
        'Os pedidos são encaminhados para reservas@hexecutivo.com ou preparados no WhatsApp para confirmação direta de disponibilidade pela receção.',
      backToDirectory: 'Voltar ao diretório de alojamento',
    },
    experiencesPage: {
      kicker: 'Experiências e Facilidades',
      title: 'A envolvente costeira do Lobito e serviços confirmados',
      lead:
        'Apresentamos exclusivamente os atrativos de localização e facilidades efetivamente confirmadas para o Hotel Executivo.',
      items: [
        {
          kicker: 'Localização',
          title: 'Proximidade à praia e à costa atlântica',
          description:
            'Situado na península da Restinga, o hotel beneficia de proximidade imediata às praias urbanas do Lobito e à brisa costeira.',
        },
        {
          kicker: 'Paisagem urbana',
          title: 'Acesso à Baía do Lobito',
          description:
            'A ligação direta à Baía do Lobito facilita deslocações para atividades náuticas, passeios pela marginal e encontros profissionais na cidade.',
        },
        {
          kicker: 'Alojamento',
          title: 'Referências a vista mar e varandas',
          description:
            'A unidade inclui alojamentos com referências a vista mar e apresenta uma arquitetura marcada por varandas recuadas com guarda em vidro.',
        },
        {
          kicker: 'Conectividade e apoio',
          title: 'Internet e apoio ao hóspede',
          description:
            'O Hotel Executivo disponibiliza acesso à internet e serviços de apoio ao hóspede para acompanhar estadias de negócios ou lazer.',
        },
      ],
      disclaimerTitle: 'Nota sobre facilidades adicionais',
      disclaimerBody:
        'Outros serviços como restaurante, pequeno-almoço, estacionamento privativo, ginásio ou piscina não constam nesta página porque ainda não foram formalmente confirmados para publicação.',
    },
    galleryPage: {
      kicker: 'Galeria',
      title: 'Fotografia oficial do Hotel Executivo',
      lead:
        'Registos arquitetónicos e materiais promocionais oficiais fornecidos para o projeto. As fotografias de interiores e quartos serão integradas assim que disponibilizadas pela unidade.',
      categories: {
        all: 'Todas',
        exterior: 'Exterior',
        architecture: 'Arquitetura',
        balconies: 'Varandas',
        promotional: 'Material promocional',
      },
      lightboxClose: 'Fechar visualização',
      lightboxPrev: 'Fotografia anterior',
      lightboxNext: 'Fotografia seguinte',
      pendingSectionTitle: 'Fotografias de interiores e quartos',
      pendingSectionText:
        'Para manter a autenticidade visual da marca, não utilizamos fotografias de banco de imagens genéricas. Esta secção será atualizada com fotografias reais dos quartos, receção e espaços comuns após receção do acervo oficial do Hotel Executivo.',
    },
    reservationsPage: {
      kicker: 'Reservas',
      title: 'Enviar pedido de reserva',
      lead:
        'Preencha o formulário abaixo com as datas pretendidas. O pedido será encaminhado para reservas@hexecutivo.com para verificação de disponibilidade pela equipa do hotel.',
      importantNoteTitle: 'Informação importante sobre disponibilidade',
      importantNoteBody:
        'Este formulário e o canal WhatsApp servem exclusivamente para pedidos de reserva. Não existe confirmação instantânea automática nem base de dados interna. A sua reserva apenas fica garantida após confirmação direta da equipa do Hotel Executivo.',
      form: {
        fullName: 'Nome completo',
        email: 'Endereço de email',
        phone: 'Número de telefone',
        checkIn: 'Data de check-in',
        checkOut: 'Data de check-out',
        guests: 'Número de hóspedes',
        roomsCount: 'Número de quartos',
        category: 'Tipologia pretendida',
        categoryAny: 'Sem preferência / sugerir disponível',
        notes: 'Pedidos adicionais',
        notesPlaceholder: 'Ex.: preferência de piso, horário estimado de chegada ou necessidades específicas.',
        privacyLabel:
          'Autorizo o encaminhamento destes dados ao Hotel Executivo para tratamento e resposta ao meu pedido de reserva, nos termos da',
        privacyLink: 'Política de Privacidade',
        submit: 'Enviar pedido de reserva',
        submitting: 'A enviar pedido...',
        orWhatsApp: 'Preparar pedido no WhatsApp',
        honeypotLabel: 'Não preencher este campo',
      },
      validation: {
        fullNameRequired: 'Por favor, indique o seu nome completo.',
        emailInvalid: 'Por favor, introduza um endereço de email válido.',
        phoneRequired: 'Por favor, indique um número de telefone para contacto.',
        checkInRequired: 'Selecione a data de check-in.',
        checkOutRequired: 'Selecione a data de check-out.',
        checkInPast: 'A data de check-in não pode ser anterior ao dia de hoje.',
        checkOutAfterCheckIn: 'A data de check-out deve ser posterior à data de check-in.',
        guestsInvalid: 'Indique pelo menos 1 hóspede.',
        roomsInvalid: 'Indique pelo menos 1 quarto.',
        privacyRequired: 'É necessário aceitar a política de privacidade para enviar o pedido.',
      },
      success: {
        title: 'Pedido encaminhado com sucesso',
        body: 'O seu pedido de reserva foi submetido ao serviço de encaminhamento para reservas@hexecutivo.com. A nossa equipa verificará a disponibilidade e responderá diretamente através dos contactos fornecidos.',
        refLabel: 'Referência do pedido',
        disclaimer: 'Atenção: este aviso confirma o envio do pedido e não representa uma confirmação definitiva de quarto.',
        newRequest: 'Enviar novo pedido',
      },
      unconfigured: {
        title: 'Configuração de envio automático pendente',
        body: 'O endpoint externo de email (VITE_RESERVATION_FORM_ENDPOINT) ainda não está configurado neste ambiente de demonstração. O seu pedido foi preparado com todos os dados para envio direto através do seu cliente de email ou WhatsApp para reservas@hexecutivo.com.',
        openMailClient: 'Abrir email pré-preenchido',
        openWhatsApp: 'Enviar pedido via WhatsApp',
      },
      error: {
        title: 'Não foi possível enviar automaticamente',
        body: 'Ocorreu um erro ao comunicar com o serviço de formulários. Pode concluir o pedido imediatamente por email direto ou WhatsApp.',
      },
      sideCard: {
        title: 'Contactos diretos de reservas',
        addressLabel: 'Morada',
        phoneLabel: 'Telefone principal',
        emailLabel: 'Email de reservas',
        whatsappNote: 'O WhatsApp utiliza inicialmente o número principal fornecido. Confirme a ligação WhatsApp antes da ativação final em produção.',
      },
    },
    contactPage: {
      kicker: 'Contactos',
      title: 'Fale com o Hotel Executivo',
      lead:
        'Estamos disponíveis para responder a pedidos de alojamento, informações de chegada e consultas gerais sobre a sua estadia na Restinga, Lobito.',
      infoTitle: 'Dados oficiais principais',
      addressLabel: 'Endereço',
      phoneLabel: 'Telefone principal',
      emailLabel: 'Email de reservas',
      whatsappLabel: 'WhatsApp',
      directionsCta: 'Obter direções no Google Maps',
      verificationTitle: 'Contactos adicionais em verificação',
      verificationText:
        'Nos materiais promocionais fornecidos aparecem também outros números telefónicos e um endereço de email alternativo. Estes dados permanecem registados na configuração central para validação pela administração antes de serem adotados como canais principais.',
      socialTitle: 'Redes sociais',
      socialPending: 'Ligações oficiais de redes sociais serão publicadas assim que forem confirmadas pela administração do hotel.',
      formTitle: 'Enviar mensagem direta',
      formSubtitle: 'Preencha os seus dados para encaminhar uma questão geral para reservas@hexecutivo.com.',
      formSubject: 'Assunto',
      formMessage: 'Mensagem',
      formSubmit: 'Enviar mensagem',
      formSuccess: 'A sua mensagem foi encaminhada com sucesso. A equipa do Hotel Executivo responderá brevemente.',
      mapTitle: 'Localização na Restinga, Lobito',
      mapDesc:
        'A Rua Dr. Vieira Machado situa-se na península da Restinga, a curta distância da praia e da Baía do Lobito, província de Benguela.',
    },
    privacyPage: {
      kicker: 'Privacidade',
      title: 'Política de Privacidade e Tratamento de Dados',
      updated: 'Última atualização: Dezembro de 2026',
      sections: [
        {
          heading: '1. Finalidade da recolha',
          body: 'Os dados pessoais introduzidos nos formulários de pedido de reserva ou contacto (nome, email, telefone, datas pretendidas, número de hóspedes e pedidos adicionais) são utilizados exclusivamente para responder à sua solicitação e verificar disponibilidade no Hotel Executivo.',
        },
        {
          heading: '2. Ausência de armazenamento permanente no website',
          body: 'Esta plataforma digital funciona numa arquitetura estática e não mantém base de dados própria de clientes, contas de utilizador ou histórico interno de reservas. As submissões são apenas reencaminhadas para o endereço oficial de reservas (reservas@hexecutivo.com) através do serviço de processamento de formulários configurado ou através da aplicação WhatsApp iniciada voluntariamente pelo visitante.',
        },
        {
          heading: '3. Consentimento e proteção contra abuso',
          body: 'O envio dos formulários requer o consentimento explícito do visitante. Implementamos mecanismos básicos de proteção contra spam (campo honeypot) e validação de dados no cliente antes do encaminhamento seguro via HTTPS.',
        },
        {
          heading: '4. Comunicações via WhatsApp e terceiros',
          body: 'Ao optar pelo botão de WhatsApp, o visitante é redirecionado para a plataforma WhatsApp com uma mensagem pré-preenchida que pode rever e editar antes de enviar. O tratamento dessa conversa rege-se pelos termos e políticas de privacidade da plataforma utilizada.',
        },
        {
          heading: '5. Contacto para questões de privacidade',
          body: 'Para esclarecimentos sobre dados submetidos ou pedidos de eliminação junto da unidade, contacte diretamente reservas@hexecutivo.com.',
        },
      ],
    },
    footer: {
      tagline: 'Hospitalidade costeira de 3 estrelas na Restinga, Lobito, província de Benguela, Angola.',
      navTitle: 'Navegação',
      contactsTitle: 'Contactos principais',
      institutionalTitle: 'Informação',
      copyright: '© 2026 Hotel Executivo. Todos os direitos reservados.',
      maintainedBy: 'Desenvolvimento e manutenção por',
    },
  },
  en: {
    htmlLang: 'en',
    localeName: 'EN',
    nav: {
      home: 'Home',
      hotel: 'The Hotel',
      accommodation: 'Accommodation',
      experiences: 'Experiences',
      gallery: 'Gallery',
      contact: 'Contact',
      reserve: 'Reserve',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    common: {
      breadcrumbsHome: 'Home',
      viewDetails: 'View details',
      requestReservation: 'Request reservation',
      whatsappInquiry: 'Inquire on WhatsApp',
      whatsappFloatLabel: 'Message on WhatsApp',
      pendingConfirmation: 'Pending confirmation',
      pendingInteriorPhoto: 'Official interior photography pending supply from the hotel',
      exteriorReferenceTag: 'Official exterior reference',
      openInMaps: 'Open location in Google Maps',
      callNow: 'Call now',
      sendEmail: 'Send email',
      readPrivacy: 'Privacy Policy',
      notFoundTitle: 'Page not found',
      notFoundDesc: 'The requested page does not exist or has moved. Use the main navigation to return to Hotel Executivo.',
      backHome: 'Back to homepage',
      learnMore: 'Learn more',
      starsLabel: '3-star hotel',
      locationLabel: 'Restinga, Lobito · Angola',
    },
    seo: {
      home: {
        title: 'Hotel Executivo — Hotel in Restinga, Lobito, Angola',
        description:
          'Hotel Executivo is a 3-star hotel on Rua Dr. Vieira Machado, Restinga, Lobito. Comfortable coastal lodging near Lobito Bay for business and leisure.',
      },
      hotel: {
        title: 'The Hotel | Hotel Executivo in Restinga, Lobito',
        description:
          'Discover Hotel Executivo’s architectural identity, coastal location in Restinga, and guest support services in Lobito, Benguela Province, Angola.',
      },
      accommodation: {
        title: 'Accommodation & Rooms | Hotel Executivo Lobito',
        description:
          'Browse accommodation categories at Hotel Executivo in Lobito, Angola, featuring sea-view references and recessed glass balconies.',
      },
      experiences: {
        title: 'Experiences & Facilities | Hotel Executivo Lobito',
        description:
          'Proximity to the beach and Lobito Bay, internet access, and guest support services at Hotel Executivo in Benguela, Angola.',
      },
      gallery: {
        title: 'Photo Gallery | Hotel Executivo Lobito',
        description:
          'Official photographs of Hotel Executivo’s architecture, balconies, and facade in Restinga, Lobito, Angola.',
      },
      reservations: {
        title: 'Reservation Requests | Hotel Executivo Lobito',
        description:
          'Submit a reservation inquiry to Hotel Executivo in Lobito. Our team responds directly by email or WhatsApp once availability is verified.',
      },
      contact: {
        title: 'Contact & Location | Hotel Executivo Lobito',
        description:
          'Rua Dr. Vieira Machado, Restinga, Lobito, Benguela. Telephone +244 931 870 987 and email reservas@hexecutivo.com.',
      },
      privacy: {
        title: 'Privacy Policy | Hotel Executivo Lobito',
        description:
          'How personal data submitted through Hotel Executivo reservation and contact forms is forwarded and handled.',
      },
    },
    home: {
      heroKicker: 'Restinga, Lobito · Benguela, Angola',
      heroTitle: 'Coastal hospitality in the heart of Restinga',
      heroSubtitle:
        'A three-star hotel on Rua Dr. Vieira Machado, near the beach and Lobito Bay. Practical comfort and attentive support for business and leisure stays.',
      heroPrimaryCta: 'Submit reservation request',
      heroSecondaryCta: 'Explore the hotel',
      widgetTitle: 'Check availability',
      widgetSubtitle: 'Direct inquiry via email or WhatsApp',
      widgetCheckIn: 'Check-in',
      widgetCheckOut: 'Check-out',
      widgetGuests: 'Guests',
      widgetCategory: 'Preferred category',
      widgetCategoryAny: 'Any available category',
      widgetSubmit: 'Continue inquiry',
      introKicker: 'Introduction',
      introTitle: 'An urban coastal stay for visitors to Lobito',
      introText:
        'Hotel Executivo pairs crisp white and deep charcoal contemporary architecture with a well-positioned address on the Restinga peninsula. Designed for corporate travellers, regional visitors, and tourists travelling through Benguela Province, the hotel offers proximity to the coast, internet access, and reliable guest support.',
      introPoints: [
        { label: 'Classification', value: '3 stars' },
        { label: 'Location', value: 'Restinga, Lobito' },
        { label: 'Setting', value: 'Near beach & bay' },
        { label: 'Support', value: 'PT / EN · Email & WhatsApp' },
      ],
      roomsKicker: 'Accommodation',
      roomsTitle: 'Stay categories',
      roomsIntro:
        'Each category has its own dedicated page. While final commercial room names, floor areas, guest capacities, and interior photographs are pending confirmation from hotel management, only verified details and official exterior references are published.',
      roomsViewAll: 'View all accommodation',
      facilitiesKicker: 'Confirmed facilities',
      facilitiesTitle: 'Thoughtful essentials for a comfortable stay',
      facilitiesItems: [
        {
          number: '01',
          title: 'Proximity to the beach and Lobito Bay',
          description:
            'Positioned in Restinga, the hotel gives guests convenient access to the shoreline and Lobito’s main coastal arteries.',
        },
        {
          number: '02',
          title: 'Internet access',
          description:
            'Connectivity available at the property to support remote work, business correspondence, and travel planning.',
        },
        {
          number: '03',
          title: 'Sea-view references & balconies',
          description:
            'Accommodation includes sea-view references alongside upper-floor recessed balconies visible across the main facade.',
        },
        {
          number: '04',
          title: 'Guest support services',
          description:
            'Direct assistance from reception for reservation inquiries, arrival coordination, and local guidance.',
        },
      ],
      locationKicker: 'Location & surroundings',
      locationTitle: 'Rua Dr. Vieira Machado, Restinga',
      locationText:
        'Restinga is one of Lobito’s most recognisable coastal districts, framed by the sheltered waters of Lobito Bay and the Atlantic Ocean. Hotel Executivo places guests close to the waterfront, business services, and connections across Benguela Province.',
      locationCta: 'View location & contact details',
      galleryKicker: 'Architecture & identity',
      galleryTitle: 'Official photography',
      galleryCta: 'Open full gallery',
      guestExpKicker: 'Hospitality standard',
      guestExpTitle: 'Clear communication from the first inquiry',
      guestExpText:
        'Every inquiry sent through this website or WhatsApp goes straight to Hotel Executivo reception. Dates, availability, and applicable rates are confirmed directly by the hotel team without intermediaries.',
      guestExpNote:
        'Note: Sending an online inquiry or WhatsApp message does not automatically confirm a reservation. Hotel staff will reply with current availability.',
      contactCtaKicker: 'Direct inquiries',
      contactCtaTitle: 'Plan your next stay in Lobito',
      contactCtaSubtitle:
        'Share your preferred dates and receive a direct response from Hotel Executivo reservations.',
    },
    hotelPage: {
      kicker: 'The Hotel',
      title: 'Contemporary architecture on the Restinga peninsula',
      lead:
        'Hotel Executivo is a three-star hotel located on Rua Dr. Vieira Machado, Restinga, Lobito, Benguela Province, Angola.',
      institutionalTitle: 'Institutional profile',
      institutionalBody: [
        'Created to accommodate business travellers, regional visitors, and tourists, Hotel Executivo provides comfortable lodging in one of the most distinctive coastal areas of Angola.',
        'This official digital platform presents only verified facts supplied for the project alongside genuine hotel photography. No unverified historical claims, invented awards, or unconfirmed amenities are published.',
      ],
      architectureTitle: 'Architectural identity',
      architectureBody:
        'The exterior pairs smooth white masonry with deep charcoal recessed planes. Its rounded corner features vertical EXECUTIVO lettering, while the four upper storeys form a symmetrical grid of recessed glass-railed balconies. At roof level, the illuminated lattice H structure marks the hotel against the Restinga sky.',
      philosophyTitle: 'Hospitality approach',
      philosophyItems: [
        {
          title: 'Clarity and accuracy',
          description: 'Transparent information about location, official contacts, and confirmed services before arrival.',
        },
        {
          title: 'Accessible communication',
          description: 'Direct support in Portuguese and English via telephone, email, or WhatsApp.',
        },
        {
          title: 'Coastal positioning',
          description: 'Set near the beach and Lobito Bay, suited to both productive business trips and restful stays.',
        },
      ],
    },
    accommodationPage: {
      kicker: 'Accommodation',
      title: 'Accommodation categories at Hotel Executivo',
      lead:
        'Explore dedicated pages for each accommodation category. Every profile clearly distinguishes verified facts from technical details awaiting formal confirmation.',
      noticeTitle: 'Editorial accuracy notice',
      noticeText:
        'To maintain strict factual integrity, we do not invent rates, room sizes, capacities, or commercial labels. Fields pending confirmation are marked directly on each page until verified by hotel management.',
      specsTitle: 'Specifications',
      specArea: 'Approximate size',
      specCapacity: 'Maximum capacity',
      specBeds: 'Bed configuration',
      specView: 'View',
      specRate: 'Indicative rate',
      specPending: 'Pending hotel confirmation',
      amenitiesTitle: 'Amenities & verification status',
      statusConfirmed: 'Confirmed',
      statusExterior: 'Visible on facade',
      statusPending: 'Pending confirmation',
      relatedTitle: 'Other accommodation',
      reserveRoomCta: 'Request this category',
      inquiryNotice:
        'Inquiries are routed to reservas@hexecutivo.com or prepared for WhatsApp so reception can confirm availability directly.',
      backToDirectory: 'Back to accommodation overview',
    },
    experiencesPage: {
      kicker: 'Experiences & Facilities',
      title: 'Lobito’s coastal setting and confirmed services',
      lead:
        'Only confirmed property services and verified location advantages are presented here.',
      items: [
        {
          kicker: 'Location',
          title: 'Proximity to the beach and Atlantic coast',
          description:
            'Positioned on the Restinga peninsula, Hotel Executivo places guests near Lobito’s shoreline and sea breeze.',
        },
        {
          kicker: 'Surroundings',
          title: 'Access to Lobito Bay',
          description:
            'Direct proximity to Lobito Bay supports convenient travel along the waterfront and across the city.',
        },
        {
          kicker: 'Accommodation',
          title: 'Sea-view references & balconies',
          description:
            'Hotel accommodation includes sea-view references and recessed upper-floor balconies visible on the main facade.',
        },
        {
          kicker: 'Connectivity & support',
          title: 'Internet access & guest support',
          description:
            'Internet connectivity and dedicated guest support services assist travellers throughout business or leisure visits.',
        },
      ],
      disclaimerTitle: 'Notice on additional facilities',
      disclaimerBody:
        'Other services such as restaurant dining, breakfast service, private parking, gym, or swimming pool are intentionally omitted until formally confirmed by the hotel.',
    },
    galleryPage: {
      kicker: 'Gallery',
      title: 'Official Hotel Executivo photography',
      lead:
        'Genuine architectural imagery and official promotional materials supplied for the project. Room interiors will be added once received from the hotel.',
      categories: {
        all: 'All',
        exterior: 'Exterior',
        architecture: 'Architecture',
        balconies: 'Balconies',
        promotional: 'Promotional material',
      },
      lightboxClose: 'Close image view',
      lightboxPrev: 'Previous image',
      lightboxNext: 'Next image',
      pendingSectionTitle: 'Room & interior photography',
      pendingSectionText:
        'To protect brand authenticity, no generic stock photography is used on this platform. Authentic interior photos of guest rooms, reception, and common spaces will be added upon receipt of the hotel’s official photo archive.',
    },
    reservationsPage: {
      kicker: 'Reservations',
      title: 'Submit a reservation request',
      lead:
        'Complete the form below with your preferred dates. Requests are forwarded to reservas@hexecutivo.com so reception can verify live availability.',
      importantNoteTitle: 'Important notice on availability',
      importantNoteBody:
        'This form and WhatsApp are inquiry channels only. There is no instant automated booking or internal reservation database. A stay is confirmed only after direct reply from Hotel Executivo staff.',
      form: {
        fullName: 'Full name',
        email: 'Email address',
        phone: 'Telephone number',
        checkIn: 'Check-in date',
        checkOut: 'Check-out date',
        guests: 'Number of guests',
        roomsCount: 'Number of rooms',
        category: 'Preferred accommodation category',
        categoryAny: 'No preference / suggest available',
        notes: 'Additional requests',
        notesPlaceholder: 'E.g. floor preference, estimated arrival time, or specific questions.',
        privacyLabel:
          'I consent to these details being forwarded to Hotel Executivo to process and reply to my reservation inquiry under the',
        privacyLink: 'Privacy Policy',
        submit: 'Submit reservation request',
        submitting: 'Submitting inquiry...',
        orWhatsApp: 'Prepare inquiry on WhatsApp',
        honeypotLabel: 'Leave this field blank',
      },
      validation: {
        fullNameRequired: 'Please enter your full name.',
        emailInvalid: 'Please enter a valid email address.',
        phoneRequired: 'Please provide a contact telephone number.',
        checkInRequired: 'Please select a check-in date.',
        checkOutRequired: 'Please select a check-out date.',
        checkInPast: 'Check-in date cannot be in the past.',
        checkOutAfterCheckIn: 'Check-out date must be after check-in date.',
        guestsInvalid: 'Please enter at least 1 guest.',
        roomsInvalid: 'Please enter at least 1 room.',
        privacyRequired: 'Please accept the privacy policy before submitting.',
      },
      success: {
        title: 'Inquiry forwarded successfully',
        body: 'Your reservation inquiry has been routed to reservas@hexecutivo.com. Our team will check availability and respond using your supplied contact details.',
        refLabel: 'Inquiry reference',
        disclaimer: 'Please note: this confirms submission of your inquiry, not a confirmed room reservation.',
        newRequest: 'Submit another inquiry',
      },
      unconfigured: {
        title: 'Automated email endpoint pending setup',
        body: 'The external form-forwarding endpoint (VITE_RESERVATION_FORM_ENDPOINT) is not yet configured in this preview environment. Your inquiry has been formatted and is ready to send directly via your email client or WhatsApp to reservas@hexecutivo.com.',
        openMailClient: 'Open pre-filled email',
        openWhatsApp: 'Send inquiry via WhatsApp',
      },
      error: {
        title: 'Automated submission failed',
        body: 'We could not reach the form-forwarding service right now. You can send the exact same request immediately via email or WhatsApp.',
      },
      sideCard: {
        title: 'Direct reservation contacts',
        addressLabel: 'Address',
        phoneLabel: 'Primary telephone',
        emailLabel: 'Reservation email',
        whatsappNote: 'WhatsApp defaults to the main supplied telephone number. Confirm active WhatsApp registration prior to production launch.',
      },
    },
    contactPage: {
      kicker: 'Contact',
      title: 'Contact Hotel Executivo',
      lead:
        'Reach our team for accommodation inquiries, arrival information, and general questions regarding your stay in Restinga, Lobito.',
      infoTitle: 'Primary official details',
      addressLabel: 'Address',
      phoneLabel: 'Main telephone',
      emailLabel: 'Reservation email',
      whatsappLabel: 'WhatsApp',
      directionsCta: 'Get directions on Google Maps',
      verificationTitle: 'Additional contacts pending verification',
      verificationText:
        'Additional telephone numbers and an alternative email address appear in supplied promotional materials. They remain documented in central configuration for management verification before being promoted as primary lines.',
      socialTitle: 'Social media',
      socialPending: 'Verified official social media links will be published once confirmed by hotel management.',
      formTitle: 'Send a direct message',
      formSubtitle: 'Complete the form below to forward an inquiry to reservas@hexecutivo.com.',
      formSubject: 'Subject',
      formMessage: 'Message',
      formSubmit: 'Send message',
      formSuccess: 'Your message has been forwarded. The Hotel Executivo team will reply shortly.',
      mapTitle: 'Location in Restinga, Lobito',
      mapDesc:
        'Rua Dr. Vieira Machado lies on the Restinga peninsula, moments from the beach and Lobito Bay in Benguela Province.',
    },
    privacyPage: {
      kicker: 'Privacy',
      title: 'Privacy Policy & Data Handling',
      updated: 'Last updated: December 2026',
      sections: [
        {
          heading: '1. Purpose of collection',
          body: 'Personal details submitted via reservation or contact forms (name, email, telephone, requested dates, guest count, and additional notes) are used strictly to process and respond to your inquiry regarding Hotel Executivo.',
        },
        {
          heading: '2. No permanent database storage on this website',
          body: 'This digital platform operates on a static-first architecture with no internal customer database, user accounts, or booking ledger. Form submissions are solely forwarded to the hotel’s reservation inbox (reservas@hexecutivo.com) via the configured form-processing endpoint, or sent directly through WhatsApp when chosen by the visitor.',
        },
        {
          heading: '3. Consent and spam protection',
          body: 'Submitting any form requires explicit privacy consent. Client-side validation and honeypot spam protection help ensure inquiries arrive cleanly over HTTPS.',
        },
        {
          heading: '4. WhatsApp communications',
          body: 'Choosing WhatsApp opens the platform with a pre-filled message that visitors review and edit before sending. Messages sent via WhatsApp are governed by that platform’s privacy terms.',
        },
        {
          heading: '5. Privacy inquiries',
          body: 'For questions about submitted data or deletion requests with the hotel, contact reservas@hexecutivo.com directly.',
        },
      ],
    },
    footer: {
      tagline: 'Three-star coastal hospitality in Restinga, Lobito, Benguela Province, Angola.',
      navTitle: 'Navigation',
      contactsTitle: 'Primary contacts',
      institutionalTitle: 'Information',
      copyright: '© 2026 Hotel Executivo. All rights reserved.',
      maintainedBy: 'Developed and maintained by',
    },
  },
} as const;
