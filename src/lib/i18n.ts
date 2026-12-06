export type Locale = "nl" | "en";

export type PropertyTypeKey =
  | "apartment"
  | "house"
  | "multifamily"
  | "portfolio";

export type TimelineKey = "asap" | "1_3_months" | "3_6_months" | "flexible";

export interface TransactionItem {
  id: string;
  category: "multifamily" | "residential" | "mixed_use" | "portfolio";
  title: string;
  city: string;
  region: string;
  units: string;
  closingSpeed: string;
  yearBuilt: string;
  condition: string;
  summary: string;
  highlights: string[];
}

export interface Dictionary {
  meta: {
    siteName: string;
    tagline: string;
  };
  nav: {
    home: string;
    howItWorks: string;
    about: string;
    transactions: string;
    contact: string;
    privacy: string;
    cta: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    badge: string;
    badgeMobile: string;
    corridor: string;
    deskStatus: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    reassurance: string[];
    widgetEyebrow: string;
    widgetTitle: string;
    widgetSubtitle: string;
    widgetFooter: string;
    widgetContinue: string;
  };
  trustStrip: {
    label: string;
    metrics: {
      value: string;
      label: string;
      detail: string;
    }[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      duration: string;
      description: string;
    }[];
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badge: string;
    playLabel: string;
    pauseLabel: string;
    ctaLabel: string;
    chapters: {
      id: string;
      number: string;
      tag: string;
      title: string;
      caption: string;
      location: string;
      metric: string;
      image: string;
    }[];
  };
  sellerSituations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      key: "tax" | "succession" | "retirement" | "esg";
      title: string;
      description: string;
    }[];
  };
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    columnCriterion: string;
    columnHuurbaken: string;
    columnBroker: string;
    recommendedBadge: string;
    rows: {
      criterion: string;
      huurbaken: string;
      broker: string;
    }[];
  };
  whatWeBuy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    categories: {
      key: string;
      title: string;
      badge: string;
      description: string;
      specs: string[];
    }[];
  };
  valuation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sideTitle: string;
    sidePoints: string[];
    sideCapitalNote: string;
    stepLabel: string;
    steps: {
      id: number;
      shortTitle: string;
      title: string;
      description: string;
    }[];
    propertyTypes: {
      key: PropertyTypeKey;
      label: string;
      subtitle: string;
      unitsHint: string;
    }[];
    fields: {
      cityOrPostal: string;
      cityPlaceholder: string;
      units: string;
      unitsPlaceholder: string;
      annualRent: string;
      annualRentPlaceholder: string;
      annualRentHelper: string;
      timeline: string;
      timelines: { key: TimelineKey; label: string }[];
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      notes: string;
      notesPlaceholder: string;
      privacyConsentPrefix: string;
      privacyConsentLink: string;
      privacyConsentSuffix: string;
    };
    estimatePreview: {
      label: string;
      sublabel: string;
      basedOn: string;
      brokerSavingsLabel: string;
      brokerSavingsNote: string;
    };
    buttons: {
      back: string;
      next: string;
      submit: string;
      submitting: string;
      newRequest: string;
    };
    validation: {
      selectPropertyType: string;
      cityRequired: string;
      unitsRequired: string;
      rentRequired: string;
      nameRequired: string;
      emailRequired: string;
      phoneRequired: string;
      consentRequired: string;
    };
    confirmation: {
      badge: string;
      title: string;
      subtitle: string;
      referenceLabel: string;
      copyReference: string;
      copiedReference: string;
      summaryTitle: string;
      nextStepsTitle: string;
      nextSteps: {
        time: string;
        title: string;
        desc: string;
      }[];
      confidentialityNote: string;
    };
    serverError: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  trustBadges: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badges: {
      key: "notary" | "gdpr" | "equity" | "tenants";
      tag: string;
      title: string;
      description: string;
    }[];
    ctaLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    crossBorderBadge: string;
    storyTitle: string;
    storyParagraphs: string[];
    pillarsTitle: string;
    pillars: {
      title: string;
      description: string;
    }[];
    criteriaEyebrow: string;
    criteriaTitle: string;
    criteriaSubtitle: string;
    criteria: {
      label: string;
      value: string;
      detail: string;
    }[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  transactions: {
    eyebrow: string;
    title: string;
    lead: string;
    disclaimerTitle: string;
    disclaimerText: string;
    filters: {
      all: string;
      multifamily: string;
      residential: string;
      mixed_use: string;
      portfolio: string;
    };
    labels: {
      units: string;
      closingSpeed: string;
      yearBuilt: string;
      condition: string;
      illustrativeTag: string;
    };
    items: TransactionItem[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    lastUpdated: string;
    lead: string;
    sections: {
      heading: string;
      paragraphs: string[];
      bullets?: string[];
    }[];
    contactBox: {
      title: string;
      entity: string;
      address: string;
      email: string;
      note: string;
    };
  };
  footer: {
    description: string;
    originBadge: string;
    navTitle: string;
    legalTitle: string;
    brandKitLink: string;
    contactTitle: string;
    directDesk: string;
    hours: string;
    offices: string;
    copyright: string;
    builtByPrefix: string;
    authorModal: {
      eyebrow: string;
      nameLabel: string;
      phoneLabel: string;
      callAction: string;
      copyPhone: string;
      copiedPhone: string;
      closeLabel: string;
    };
    disclaimer: string;
  };
  mobileStickyCta: {
    label: string;
    sublabel: string;
    button: string;
  };
  brandKit: {
    eyebrow: string;
    title: string;
    lead: string;
    logoTitle: string;
    logoSubtitle: string;
    lightSurface: string;
    darkSurface: string;
    faviconLabel: string;
    downloadLogo: string;
    downloadFavicon: string;
    colorsTitle: string;
    colorsSubtitle: string;
    copyHex: string;
    copiedHex: string;
    typographyTitle: string;
    typographySubtitle: string;
    headingsRole: string;
    bodyRole: string;
    sampleHeading: string;
    sampleBody: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    deskTitle: string;
    deskSubtitle: string;
    offices: {
      city: string;
      role: string;
      address: string;
    }[];
    directChannels: {
      emailLabel: string;
      emailValue: string;
      phoneLabel: string;
      phoneValue: string;
      hoursLabel: string;
      hoursValue: string;
    };
    valuationBox: {
      title: string;
      description: string;
      cta: string;
    };
    formTitle: string;
    formSubtitle: string;
    topicLabel: string;
    topics: {
      key: "property_sale" | "portfolio" | "advisor" | "general";
      label: string;
    }[];
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      consentPrefix: string;
      consentLink: string;
      consentSuffix: string;
    };
    submit: string;
    submitting: string;
    validation: {
      nameRequired: string;
      emailRequired: string;
      messageRequired: string;
      consentRequired: string;
      serverError: string;
    };
    confirmation: {
      badge: string;
      title: string;
      subtitle: string;
      referenceLabel: string;
      copyReference: string;
      copiedReference: string;
      note: string;
      sendAnother: string;
    };
  };
  howItWorksPage: {
    eyebrow: string;
    title: string;
    lead: string;
    roadmapEyebrow: string;
    roadmapTitle: string;
    roadmapSubtitle: string;
    phases: {
      step: string;
      timing: string;
      title: string;
      description: string;
      ownerEffort: string;
      huurbakenHandles: string;
    }[];
    docsEyebrow: string;
    docsTitle: string;
    docsSubtitle: string;
    stageInitial: {
      badge: string;
      title: string;
      subtitle: string;
      items: string[];
    };
    stageClosing: {
      badge: string;
      title: string;
      subtitle: string;
      items: string[];
    };
    guaranteesEyebrow: string;
    guaranteesTitle: string;
    guarantees: {
      key: "discretion" | "certainty" | "tenants";
      title: string;
      description: string;
    }[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  nl: {
    meta: {
      siteName: "Huurbaken",
      tagline: "Directe aankoop van verhuurd woonvastgoed",
    },
    nav: {
      home: "Home",
      howItWorks: "Werkwijze",
      about: "Over ons",
      transactions: "Transacties",
      contact: "Contact",
      privacy: "Privacy & AVG",
      cta: "Vrijblijvend bod aanvragen",
      languageLabel: "Taal",
      menuOpen: "Menu openen",
      menuClose: "Menu sluiten",
    },
    hero: {
      badge: "Duits institutioneel kapitaal · Actief in Nederland & Benelux",
      badgeMobile: "Duits kapitaal · Actief in NL & Benelux",
      corridor: "Frankfurt am Main · Amsterdam · Utrecht · Rotterdam",
      deskStatus: "Acquisitiedesk actief · Reactie binnen 48 uur",
      headline:
        "Verkoop uw verhuurde woning of pand direct — zonder gedoe of makelaarskosten",
      subheadline:
        "Huurbaken koopt verhuurde woningen, beleggingspanden en portefeuilles direct uit eigen kapitaal. Volledig discreet, zonder financieringsvoorbehoud en met 100% continuïteit voor uw zittende huurders.",
      primaryCta: "Ontvang bod binnen 48 uur",
      secondaryCta: "Bekijk recente transacties",
      reassurance: [
        "Directe koper — geen makelaar of tussenpersoon",
        "Geen bezichtigingen die uw huurders belasten",
        "Aankoop in huidige staat ('as-is'), ook bij achterstallig onderhoud",
      ],
      widgetEyebrow: "Stap 1 van 3 · Directe waardebepaling",
      widgetTitle: "Wat voor verhuurd vastgoed wilt u verkopen?",
      widgetSubtitle:
        "Selecteer uw objecttype voor een indicatief en vrijblijvend bod binnen 48 uur.",
      widgetFooter: "100% vertrouwelijk · Vrijblijvend · Geen courtage",
      widgetContinue: "Ga verder naar stap 2",
    },
    trustStrip: {
      label: "Institutionele slagkracht, persoonlijke afhandeling",
      metrics: [
        {
          value: "€180M+",
          label: "Aangekocht volume",
          detail: "Langetermijn portefeuille in DACH & Benelux",
        },
        {
          value: "48 uur",
          label: "Vrijblijvend bod",
          detail: "Transparante indicatie op basis van huurstromen",
        },
        {
          value: "0%",
          label: "Makelaarscourtage",
          detail: "Directe aankoop zonder verkoop- of opstartkosten",
        },
        {
          value: "100%",
          label: "Huurderscontinuïteit",
          detail: "Bestaande huurcontracten worden volledig gerespecteerd",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Onze werkwijze",
      title: "In drie heldere stappen naar een zekere overdracht",
      subtitle:
        "Geen maandenlange verkooptrajecten op Funda, geen onzekere koper-financieringen. Wij hanteren een strak, transparant en discreet acquisitieproces.",
      steps: [
        {
          number: "01",
          title: "Deel de kerngegevens",
          duration: "2 minuten",
          description:
            "Vul via ons korte formulier het objecttype, de locatie, het aantal eenheden en de indicatieve kale jaarhuur in. Vertrouwelijkheid staat vanaf het eerste contact voorop.",
        },
        {
          number: "02",
          title: "Transparant bod binnen 48 uur",
          duration: "Binnen 48 uur",
          description:
            "Ons acquisitieteam analyseert uw pand op basis van actuele marktreferenties en huurovereenkomsten en doet een helder, vrijblijvend indicatief voorstel.",
        },
        {
          number: "03",
          title: "Directe notariële overdracht",
          duration: "Op uw tempo",
          description:
            "Na een korte, discrete inspectie leggen we de koopovereenkomst vast zonder financieringsvoorbehoud. U kiest de gewenste passeerdatum bij de notaris.",
        },
      ],
    },
    showcase: {
      eyebrow: "Een kijkje achter onze werkwijze",
      title: "Langetermijn rentmeesterschap in beeld",
      subtitle:
        "Wij kopen geen vastgoed voor snelle doorverkoop, maar om karakteristieke woonpanden generaties lang zorgvuldig te behouden en te verduurzamen.",
      badge: "Visuele impressie · DACH & Benelux",
      playLabel: "Hervat weergave",
      pauseLabel: "Pauzeer weergave",
      ctaLabel: "Ontdek onze filosofie",
      chapters: [
        {
          id: "beacon",
          number: "01",
          tag: "Stabiel baken",
          title: "Rust en continuïteit voor verhuurder én huurder",
          caption:
            "Discrete off-market acquisitie van karakteristieke woonpanden zonder publieke bezichtigingen of onrust in het pand.",
          location: "Amsterdam & Utrecht · Woonpanden",
          metric: "100% huurdersbehoud",
          image: "/images/showcase-stewardship.jpg",
        },
        {
          id: "capital",
          number: "02",
          tag: "Duits eigen kapitaal",
          title: "Institutionele slagkracht zonder bankvoorbehoud",
          caption:
            "Gefinancierd vanuit langjarig Duits familie- en institutioneel vermogen, waardoor iedere notariële overdracht vaststaat.",
          location: "DACH & Benelux · Bestandshalter",
          metric: "€180M+ portefeuille",
          image: "/images/about-portfolio.jpg",
        },
        {
          id: "stewardship",
          number: "03",
          tag: "Duurzame opwaardering",
          title: "Aankoop 'as-is' met focus op toekomstige waarde",
          caption:
            "Wij nemen achterstallig onderhoud en verduurzamingsopgaven na overdracht volledig op ons, met respect voor historische architectuur.",
          location: "Randstad & sterke steden",
          metric: "Overdracht vanaf 21 dagen",
          image: "/images/property-multifamily.jpg",
        },
      ],
    },
    sellerSituations: {
      eyebrow: "Veelvoorkomende verkoopsituaties",
      title: "Wanneer verhuurders kiezen voor een directe overdracht",
      subtitle:
        "Iedere eigenaar heeft een eigen aanleiding. Wij stemmen snelheid, discretie en overdrachtsdatum volledig af op uw persoonlijke situatie.",
      items: [
        {
          key: "tax",
          title: "Box 3 & fiscale herstructurering",
          description:
            "Heldere overdracht nog vóór een fiscaal peilmoment, met flexibele notariële planning en zekere liquiditeit.",
        },
        {
          key: "succession",
          title: "Nalatenschap & vermogensopvolging",
          description:
            "Ontzorging voor erfgenamen of families die een verhuurd pand zonder bouwkundige garanties of gedoe willen overdragen.",
        },
        {
          key: "retirement",
          title: "Afbouwen van actief beheer",
          description:
            "Voor particuliere verhuurders die het beheer willen beëindigen én zeker willen weten dat trouwe huurders goed achterblijven.",
        },
        {
          key: "esg",
          title: "Verduurzaming & Wet betaalbare huur",
          description:
            "Geen investeringslast voor energielabels of groot onderhoud — wij kopen 'as-is' en nemen het volledige verduurzamingstraject over.",
        },
      ],
    },
    comparison: {
      eyebrow: "Directe verkoop vs. traditionele makelaar",
      title: "Waarom verhuurders kiezen voor een directe overdracht aan Huurbaken",
      subtitle:
        "Het verkopen van verhuurd vastgoed vraagt om discretie en zekerheid. Vergelijk onze directe aanpak met een regulier verkooptraject.",
      columnCriterion: "Criterium",
      columnHuurbaken: "Huurbaken Directe Aankoop",
      columnBroker: "Traditionele Makelaar",
      recommendedBadge: "Aanbevolen voor verhuurd bezit",
      rows: [
        {
          criterion: "Bezichtigingen & rust voor huurders",
          huurbaken: "Maximaal één korte, discrete opname — geen overlast",
          broker: "Meerdere bezichtigingsrondes met vreemden over de vloer",
        },
        {
          criterion: "Makelaarscourtage & verkoopkosten",
          huurbaken: "0% courtage, geen marketing- of opstartkosten",
          broker: "1,5% tot 2,5% courtage exclusief btw en bijkomende kosten",
        },
        {
          criterion: "Financieringszekerheid",
          huurbaken: "Eigen Duits institutioneel kapitaal — zonder voorbehoud",
          broker: "Vaak afhankelijk van bankfinanciering (6–10 weken onzekerheid)",
        },
        {
          criterion: "Discretie & privacy",
          huurbaken: "100% off-market, geen publieke advertenties",
          broker: "Openbare plaatsing online, zichtbaar voor buren en huurders",
        },
        {
          criterion: "Staat van onderhoud",
          huurbaken: "Aankoop 'as-is' — geen renovatie of opknapbeurt vereist",
          broker: "Vaak prijsdruk of herstelvereisten uit bouwkundige keuring",
        },
        {
          criterion: "Doorlooptijd tot notaris",
          huurbaken: "Vanaf 21 dagen, of flexibel afgestemd op uw fiscale planning",
          broker: "Gemiddeld 4 tot 8 maanden met kans op afhaken",
        },
      ],
    },
    whatWeBuy: {
      eyebrow: "Acquisitieprofiel",
      title: "Welk verhuurd vastgoed kopen wij aan?",
      subtitle:
        "Van een enkel verhuurd appartement tot complete woonportefeuilles in de Randstad en sterke regionale steden. Wij kopen voor de lange termijn.",
      note: "Twijfelt u of uw pand binnen ons profiel past (bijvoorbeeld bij energielabel E–G, erfpacht of gemengde bestemming)? Dien uw aanvraag vrijblijvend in — wij beoordelen elk dossier individueel.",
      categories: [
        {
          key: "apartments",
          title: "Verhuurde appartementen & woningen",
          badge: "1 – 3 eenheden",
          description:
            "Zowel gereguleerde als vrije-sector verhuurde woningen, inclusief woningen binnen een VvE of verhuurd voor onbepaalde tijd.",
          specs: [
            "Onbepaalde tijd huurcontracten welkom",
            "Gereguleerd (middenhuur / sociaal) én vrije sector",
            "Overname inclusief lopende VvE-stukken",
          ],
        },
        {
          key: "multifamily",
          title: "Meergezinswoningen & beleggingspanden",
          badge: "4 – 50+ eenheden",
          description:
            "Volledige woonblokken, boven- en benedenwoningen en kleinschalige appartementencomplexen op goede stedelijke locaties.",
          specs: [
            "Gesplitst en ongesplitst eigendom",
            "Volledig of gedeeltelijk verhuurd",
            "Snelle due diligence met eigen juristen",
          ],
        },
        {
          key: "mixed",
          title: "Gemengde panden (Wonen / Commercieel)",
          badge: "Winkel-woonpanden",
          description:
            "Karakteristieke binnenstedelijke panden met een commerciële plint en bovengelegen verhuurde woonruimte (min. 60% woonoppervlak).",
          specs: [
            "Focus op hoofdaandeel wonen",
            "Historische en vooroorlogse bouw",
            "Discrete afwikkeling met alle huurders",
          ],
        },
        {
          key: "renovation",
          title: "Panden met onderhouds- of verduurzamingsopgave",
          badge: "As-is aankoop",
          description:
            "Vastgoed met achterstallig onderhoud, verouderde installaties of een lager energielabel. Wij nemen de volledige verduurzamingsinvestering over.",
          specs: [
            "Energielabel D, E, F of G geen bezwaar",
            "Geen opknapwerk vóór overdracht nodig",
            "Verduurzaming met respect voor huurders",
          ],
        },
      ],
    },
    valuation: {
      eyebrow: "Directe waardebepaling & bod",
      title: "Vraag binnen 2 minuten uw vrijblijvende bod aan",
      subtitle:
        "Deel de belangrijkste kenmerken van uw verhuurde object. Uw voortgang blijft bewaard — ook als u van taal wisselt.",
      sideTitle: "Wat u van Huurbaken mag verwachten",
      sidePoints: [
        "Persoonlijke beoordeling door een senior acquisitiemanager — geen geautomatiseerd lokbod.",
        "Binnen 48 uur een concreet en onderbouwd indicatief voorstel.",
        "Geen financieringsvoorbehoud dankzij eigen Duits institutioneel kapitaal.",
        "Volledige AVG-vertrouwelijkheid: wij benaderen nooit uw huurders zonder schriftelijk akkoord.",
      ],
      sideCapitalNote:
        "DACH & Benelux Buy-and-Hold mandaat · Geen doorverkoop of speculatie",
      stepLabel: "Stap",
      steps: [
        {
          id: 1,
          shortTitle: "Objecttype",
          title: "Kies het type verhuurd vastgoed",
          description:
            "Selecteer de categorie die het beste aansluit bij uw eigendom.",
        },
        {
          id: 2,
          shortTitle: "Kerngegevens",
          title: "Locatie, omvang & huurinkomsten",
          description:
            "Op basis van deze kerncijfers berekenen wij een realistische eerste indicatie.",
        },
        {
          id: 3,
          shortTitle: "Contactgegevens",
          title: "Waar mogen wij uw voorstel naartoe sturen?",
          description:
            "Wij nemen uitsluitend via het door u gekozen kanaal discreet contact op.",
        },
      ],
      propertyTypes: [
        {
          key: "apartment",
          label: "Verhuurd appartement",
          subtitle: "Individueel appartementsrecht met zittende huurder(s)",
          unitsHint: "Meestal 1 eenheid",
        },
        {
          key: "house",
          label: "Verhuurde woning",
          subtitle: "Eengezinswoning, herenhuis of vrijstaande huurwoning",
          unitsHint: "1 – 2 eenheden",
        },
        {
          key: "multifamily",
          label: "Beleggingspand / Meergezinswoning",
          subtitle: "Meerdere zelfstandige of onzelfstandige wooneenheden",
          unitsHint: "3 – 25 eenheden",
        },
        {
          key: "portfolio",
          label: "Portefeuille",
          subtitle: "Meerdere panden of een gespreide woningportefeuille",
          unitsHint: "10+ eenheden",
        },
      ],
      fields: {
        cityOrPostal: "Plaatsnaam of postcode",
        cityPlaceholder: "Bijv. Utrecht of 3511 AB",
        units: "Aantal verhuurde eenheden",
        unitsPlaceholder: "Bijv. 4",
        annualRent: "Indicatieve kale jaarhuur (€)",
        annualRentPlaceholder: "Bijv. 58000",
        annualRentHelper:
          "Een globale schatting volstaat voor uw eerste indicatie.",
        timeline: "Gewenste overdrachtstermijn",
        timelines: [
          { key: "asap", label: "Zo snel mogelijk (binnen 30 dagen)" },
          { key: "1_3_months", label: "Binnen 1 – 3 maanden" },
          { key: "3_6_months", label: "Binnen 3 – 6 maanden" },
          { key: "flexible", label: "Flexibel / oriënterend" },
        ],
        fullName: "Volledige naam",
        fullNamePlaceholder: "Bijv. M. van den Berg",
        email: "E-mailadres",
        emailPlaceholder: "naam@voorbeeld.nl",
        phone: "Telefoonnummer",
        phonePlaceholder: "+31 6 1234 5678",
        notes: "Optionele toelichting (bijv. energielabel, onderhoud, VvE)",
        notesPlaceholder:
          "Deel eventuele bijzonderheden zoals erfpacht, huurcontracttype of gewenste discretie...",
        privacyConsentPrefix: "Ik ga akkoord met de vertrouwelijke verwerking van mijn gegevens conform het ",
        privacyConsentLink: "privacybeleid (AVG)",
        privacyConsentSuffix: ".",
      },
      estimatePreview: {
        label: "Voorlopige bandbreedte (indicatief)",
        sublabel: "Exclusief definitieve huurlijst- en objectanalyse",
        basedOn: "Op basis van uw opgegeven jaarhuur",
        brokerSavingsLabel: "Indicatieve besparing makelaarscourtage",
        brokerSavingsNote: "o.b.v. ~2% incl. btw bij 0% courtage",
      },
      buttons: {
        back: "Vorige stap",
        next: "Volgende stap",
        submit: "Vrijblijvend bod aanvragen",
        submitting: "Aanvraag verwerken...",
        newRequest: "Nog een object aanmelden",
      },
      validation: {
        selectPropertyType: "Selecteer eerst een objecttype.",
        cityRequired: "Vul een plaatsnaam of postcode in.",
        unitsRequired: "Vul een geldig aantal eenheden in (minimaal 1).",
        rentRequired: "Vul een indicatieve kale jaarhuur in.",
        nameRequired: "Vul uw naam in.",
        emailRequired: "Vul een geldig e-mailadres in.",
        phoneRequired: "Vul een telefoonnummer in waarop u bereikbaar bent.",
        consentRequired: "Bevestig dat u akkoord gaat met het privacybeleid.",
      },
      confirmation: {
        badge: "Aanvraag succesvol ontvangen",
        title: "U ontvangt binnen 48 uur een indicatief, vrijblijvend bod",
        subtitle:
          "Dank u wel. Uw aanvraag is discreet geregistreerd bij ons acquisitieteam. Een vaste contactpersoon beoordeelt uw dossier persoonlijk.",
        referenceLabel: "Dossierreferentie",
        copyReference: "Kopieer referentie",
        copiedReference: "Gekopieerd",
        summaryTitle: "Overzicht van uw aanmelding",
        nextStepsTitle: "Wat gebeurt er nu?",
        nextSteps: [
          {
            time: "Vandaag",
            title: "Dossiercontrole & kadastrale voorstudie",
            desc: "Wij verifiëren de locatiegegevens en actuele referentietransacties — volledig op afstand.",
          },
          {
            time: "Binnen 24 uur",
            title: "Kort telefonisch afstemmingsmoment (indien gewenst)",
            desc: "Alleen als er aanvullende vragen zijn over huurcontracten of eigendomsstructuur.",
          },
          {
            time: "Binnen 48 uur",
            title: "Schriftelijk indicatief voorstel",
            desc: "U ontvangt een helder, vrijblijvend bod inclusief voorstel voor de overdrachtstermijn.",
          },
        ],
        confidentialityNote:
          "Let op: dit is een demonstratie-invoer (testgegevens) zonder opslag van persoonsgegevens. In productie wordt uw aanvraag versleuteld doorgestuurd naar de acquisitiedesk van Huurbaken.",
      },
      serverError:
        "Er ging iets mis bij het verwerken van uw aanvraag. Controleer uw invoer en probeer het opnieuw.",
    },
    faq: {
      eyebrow: "Veelgestelde vragen",
      title: "Heldere antwoorden voor verhuurders en eigenaren",
      subtitle:
        "Verkoop van verhuurd vastgoed raakt juridische, fiscale en menselijke aspecten. Dit zijn de vragen die eigenaren ons het vaakst stellen.",
      items: [
        {
          question: "Wat gebeurt er met mijn huidige huurders na de verkoop?",
          answer:
            "In Nederland geldt het wettelijke principe 'koop breekt geen huur', maar bij Huurbaken gaan we verder dan de wet vereist. Als langetermijn buy-and-hold belegger kopen wij uw pand juist vanwege de stabiele bewoning. Bestaande huurcontracten, huurvoorwaarden en opgebouwde rechten blijven 100% onaangetast, en wij verzorgen een nette, respectvolle kennismaking na de notariële overdracht.",
        },
        {
          question: "Hoe wordt de overdracht bij de notaris en fiscaliteit geregeld?",
          answer:
            "De overdracht verloopt via een Nederlandse notaris naar keuze, op de datum die aansluit bij uw vermogens- of Box 3-planning. Omdat wij geen bankfinanciering nodig hebben, kunnen wij zowel zeer snel (vanaf 21 dagen) als uitgesteld passeren. Eventuele waarborgsommen en lopende huurpenningen worden via de notariële afrekening nauwkeurig verrekend.",
        },
        {
          question: "Blijft mijn verkoopaanvraag volledig vertrouwelijk?",
          answer:
            "Absoluut. Wij werken 100% off-market. Uw woning of beleggingspand verschijnt nergens op publieke websites en wij nemen in geen geval contact op met uw huurders, buren of VvE zonder uw uitdrukkelijke voorafgaande toestemming. Alle gedeelde stukken vallen onder strenge AVG-geheimhouding.",
        },
        {
          question: "Kopen jullie ook panden met achterstallig onderhoud of een laag energielabel?",
          answer:
            "Ja. Veel particuliere verhuurders kiezen voor verkoop vanwege aankomende verduurzamingseisen, strengere regelgeving (Wet betaalbare huur) of groot onderhoud. Wij kopen panden in de huidige staat ('as-is') en nemen toekomstige renovatie- en verduurzamingsinvesteringen volledig voor onze rekening.",
        },
        {
          question: "Hoe zeker is de financiering bij Huurbaken?",
          answer:
            "Huurbaken wordt ondersteund door langetermijn Duits institutioneel familie- en pensioenkapitaal. Hierdoor kopen wij zonder financieringsvoorbehoud en zonder afhankelijkheid van lokale hypotheekbanken. Zodra wij na onze snelle due diligence tekenen, staat de overdracht vast.",
        },
        {
          question: "Zit ik ergens aan vast na het aanvragen van een bod?",
          answer:
            "Nee. Het opvragen van een indicatief bod is volledig kosteloos en vrijblijvend. U beslist in alle rust of ons voorstel aansluit bij uw verwachtingen. Ook als u besluit niet te verkopen, brengen wij nul kosten in rekening.",
        },
      ],
    },
    trustBadges: {
      eyebrow: "Zekerheden & Waarborgen",
      title: "Institutionele garanties bij elke overdracht",
      subtitle:
        "Elke transactie wordt juridisch, financieel en vertrouwelijk gewaarborgd volgens Nederlandse en Duitse standaarden.",
      badges: [
        {
          key: "notary",
          tag: "Notarieel geborgd",
          title: "Nederlandse Notaris & Derdengelden",
          description:
            "Overdracht en koopsom verlopen volledig via een Nederlandse notaris naar keuze en gecontroleerde derdengeldenrekening.",
        },
        {
          key: "gdpr",
          tag: "EU AVG / GDPR",
          title: "100% Off-Market & AVG-Conform",
          description:
            "Strikt vertrouwelijke behandeling met Europese dataopslag — wij benaderen nooit huurders of derden zonder toestemming.",
        },
        {
          key: "equity",
          tag: "Eigen Kapitaal",
          title: "Duits Institutioneel Vermogen",
          description:
            "Directe aankoop zonder bankfinanciering of financieringsvoorbehoud, met aantoonbare kapitaalkracht vóór ondertekening.",
        },
        {
          key: "tenants",
          tag: "Buy-and-Hold",
          title: "Volledige Huurderscontinuïteit",
          description:
            "Bestaande huurcontracten blijven 100% gerespecteerd — gewaarborgd door wetgeving én onze langetermijn beleggingsvisie.",
        },
      ],
      ctaLabel: "Vrijblijvend bod aanvragen",
    },
    about: {
      eyebrow: "Over Huurbaken",
      title: "Duitse degelijkheid, Nederlandse vastgoedkennis — een veilig baken voor uw bezit",
      lead: "Huurbaken is een gespecialiseerde residentiële vastgoedkoper met wortels in Duitsland en een sterke focus op de Nederlandse en Benelux huurmarkt. Wij bieden particuliere verhuurders en familiebedrijven een betrouwbare, directe exit zonder marktonrust.",
      crossBorderBadge: "DACH-kapitaal · Benelux-expertise",
      storyTitle: "Waarom wij kopen voor de lange termijn",
      storyParagraphs: [
        "De naam Huurbaken verenigt waar wij voor staan: een stabiel baken in een veranderende huurmarkt. Veranderende fiscaliteit in Box 3, verduurzamingseisen en toenemende regelgeving maken het beheer van verhuurd vastgoed voor particuliere eigenaren complexer dan ooit.",
        "Waar veel kopers enkel uit zijn op snelle uitponding, hanteert Huurbaken een klassieke Duitse 'Bestandshalter'-filosofie: wij kopen verhuurde woningen en meergezinswoningen om deze decennialang in eigendom te houden, zorgvuldig te beheren en stapsgewijs te verduurzamen.",
        "Voor verkopers betekent dit twee cruciale zekerheden: een snelle, financieel zekere transactie zonder tussenpersonen, én de geruststelling dat langjarige huurders in vertrouwde handen blijven.",
      ],
      pillarsTitle: "Onze drie institutionele uitgangspunten",
      pillars: [
        {
          title: "Eigen Duits kapitaal zonder voorbehoud",
          description:
            "Onze aankopen worden gefinancierd met langjarig Duits institutioneel eigen vermogen. Geen banktrajecten, geen afketst risico en transparante zekerheidstelling bij de notaris.",
        },
        {
          title: "Respect voor huurders & architectuur",
          description:
            "Wij zien huurders als langetermijnrelaties, niet als sluitpost. Bestaande huurovereenkomsten blijven volledig gerespecteerd en verduurzaming gebeurt in goed overleg.",
        },
        {
          title: "Discrete, efficiënte executie",
          description:
            "Eén vast aanspreekpunt van eerste waardering tot sleuteloverdracht. Geen publieke verkoopborden, geen makelaarscourtage en volledige flexibiliteit rond uw passeerdatum.",
        },
      ],
      criteriaEyebrow: "Investeringsmandaat",
      criteriaTitle: "Onze acquisitiecriteria in één oogopslag",
      criteriaSubtitle:
        "Heldere kaders zorgen ervoor dat wij binnen 48 uur uitsluitsel kunnen geven over uw pand of portefeuille.",
      criteria: [
        {
          label: "Transactieomvang",
          value: "€250.000 – €25.000.000",
          detail: "Van losse verhuurde woningen tot volledige familieportefeuilles",
        },
        {
          label: "Geografische focus",
          value: "Nederland, Randstad & sterke steden",
          detail: "Inclusief grensregio's en selectieve DACH/Benelux-locaties",
        },
        {
          label: "Objecttypen",
          value: "Wonen & gemengd (≥ 60% wonen)",
          detail: "Appartementen, eengezinswoningen, woonblokken en winkel-woonpanden",
        },
        {
          label: "Huurstatus & staat",
          value: "Verhuurd (onbepaalde tijd) · As-is",
          detail: "Zowel gereguleerde huur als vrije sector; onderhoudsopgave welkom",
        },
      ],
      ctaTitle: "Benieuwd naar de waarde van uw verhuurde pand?",
      ctaSubtitle:
        "Ontvang binnen 48 uur een discreet en vrijblijvend voorstel rechtstreeks van ons acquisitieteam.",
      ctaButton: "Start waardebepaling",
    },
    transactions: {
      eyebrow: "Recente acquisities",
      title: "Voorbeelden van succesvolle directe overdrachten",
      lead: "Een selectie van transacties die laten zien hoe wij verhuurders snel, discreet en met oog voor zittende huurders ontzorgen.",
      disclaimerTitle: "Illustratieve voorbeeldtransacties (testgegevens)",
      disclaimerText:
        "De onderstaande cases zijn representatieve voorbeeldtransacties ter illustratie van ons acquisitieprofiel, onze doorlooptijden en onze werkwijze. Werkelijke klantdossiers worden strikt vertrouwelijk behandeld.",
      filters: {
        all: "Alle transacties",
        multifamily: "Meergezinswoningen",
        residential: "Woningen",
        mixed_use: "Gemengde panden",
        portfolio: "Portefeuilles",
      },
      labels: {
        units: "Omvang",
        closingSpeed: "Tot notaris",
        yearBuilt: "Bouwjaar",
        condition: "Staat bij aankoop",
        illustrativeTag: "Illustratieve case",
      },
      items: [
        {
          id: "utrecht-12-unit",
          category: "multifamily",
          title: "12-Eenheden Wooncomplex — Binnenstad Oost",
          city: "Utrecht",
          region: "Randstad, NL",
          units: "12 appartementen",
          closingSpeed: "21 dagen tot notaris",
          yearBuilt: "1934",
          condition: "Energielabel E · As-is",
          summary:
            "Particuliere familiebelegger wilde vóór het nieuwe belastingjaar discreet afbouwen zonder onrust onder langjarige huurders. Volledige aankoop zonder financieringsvoorbehoud in drie weken afgerond.",
          highlights: [
            "0% makelaarscourtage voor verkoper",
            "Alle 12 huurcontracten ongewijzigd voortgezet",
            "Verduurzamingsplan na overdracht door Huurbaken opgepakt",
          ],
        },
        {
          id: "rotterdam-6-unit",
          category: "residential",
          title: "6 Verhuurde Boven- en Benedenwoningen — Kralingen",
          city: "Rotterdam",
          region: "Zuid-Holland, NL",
          units: "6 eenheden",
          closingSpeed: "28 dagen tot notaris",
          yearBuilt: "1928",
          condition: "Gedeeltelijk achterstallig onderhoud",
          summary:
            "Overname uit nalatenschap waarbij de erfgenamen een snelle, probleemloze afwikkeling zochten zonder bouwkundige garanties of langdurige bezichtigingen.",
          highlights: [
            "Eén korte, discrete opname volstond",
            "Geen opknap- of herstelplicht voor erfgenamen",
            "Overdracht direct afgestemd met boedelnotaris",
          ],
        },
        {
          id: "haarlem-mixed-use",
          category: "mixed_use",
          title: "Karakteristiek Winkel-Woonpand — Centrum",
          city: "Haarlem",
          region: "Noord-Holland, NL",
          units: "7 woningen + 1 winkelplint",
          closingSpeed: "32 dagen tot notaris",
          yearBuilt: "1912",
          condition: "Goed onderhouden · Monumentaal",
          summary:
            "Gemengd binnenstedelijk beleggingspand met 78% woonfunctie. Verkoper zocht een kapitaalkrachtige langetermijnpartij die het pand niet zou opsplitsen.",
          highlights: [
            "100% off-market transactie zonder publieke ruchtbaarheid",
            "Zowel winkelier als 7 bewoners behouden hun contract",
            "Flexibele opleverdatum afgestemd op herinvestering",
          ],
        },
        {
          id: "eindhoven-portfolio",
          category: "portfolio",
          title: "Regionale Woningportefeuille — Brainport & Midden-NL",
          city: "Eindhoven & 's-Hertogenbosch",
          region: "Noord-Brabant, NL",
          units: "28 eenheden (4 panden)",
          closingSpeed: "35 dagen tot notaris",
          yearBuilt: "1968 – 1994",
          condition: "Gemengd (Label C t/m F)",
          summary:
            "Geconcentreerde verkoop van vier verhuurde panden in één enkele transactie voor een ondernemer die kapitaal wilde vrijmaken voor bedrijfsopvolging.",
          highlights: [
            "Eén koopovereenkomst voor de volledige portefeuille",
            "Geen financieringsvoorbehoud dankzij eigen kapitaal",
            "Naadloze overgang van beheer voor alle 28 huishoudens",
          ],
        },
      ],
      ctaTitle: "Wilt u uw pand of portefeuille discreet bespreken?",
      ctaSubtitle:
        "Vraag binnen twee minuten een vrijblijvende indicatie aan en ontvang binnen 48 uur reactie.",
      ctaButton: "Vrijblijvend bod aanvragen",
    },
    privacy: {
      eyebrow: "Juridisch & Gegevensbescherming",
      title: "Privacyverklaring (AVG / GDPR)",
      lastUpdated: "Laatst bijgewerkt: december 2026",
      lead: "Discretie vormt de kern van onze dienstverlening. Huurbaken verwerkt persoons- en vastgoedgegevens strikt in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG / EU GDPR) en de Duitse BDSG.",
      sections: [
        {
          heading: "1. Welke gegevens wij verzamelen",
          paragraphs: [
            "Wanneer u via onze website een vrijblijvende waardebepaling aanvraagt of contact opneemt met onze acquisitiedesk, verwerken wij uitsluitend de gegevens die nodig zijn om uw vastgoed te beoordelen en contact met u op te nemen:",
          ],
          bullets: [
            "Contactgegevens: volledige naam, e-mailadres en telefoonnummer.",
            "Objectgegevens: objecttype, plaatsnaam of postcode, aantal eenheden, indicatieve kale jaarhuur, gewenste overdrachtstermijn en eventuele toelichtingen.",
            "Technische basisgegevens: uitsluitend noodzakelijke sessie- en taalvoorkeuren (NL/EN) opgeslagen in uw browser.",
          ],
        },
        {
          heading: "2. Doel en rechtsgrond van de verwerking",
          paragraphs: [
            "Wij gebruiken uw gegevens uitsluitend voor het opstellen van een indicatief, vrijblijvend bod, het voeren van precontractuele besprekingen (art. 6 lid 1 sub b AVG) en het voldoen aan wettelijke verplichtingen zoals de Wwft bij daadwerkelijke transacties (art. 6 lid 1 sub c AVG).",
            "Huurbaken verkoopt of deelt uw gegevens nimmer met externe makelaars, leadplatforms of commerciële derden.",
          ],
        },
        {
          heading: "3. Geheimhouding richting huurders en derden",
          paragraphs: [
            "Alle verstrekte object- en huurgegevens worden als strikt vertrouwelijk behandeld. Wij benaderen nooit uw huurders, VvE-beheerder of lokale relaties zonder uw voorafgaande schriftelijke toestemming.",
          ],
        },
        {
          heading: "4. Bewaartermijnen & Europese opslag",
          paragraphs: [
            "Indien een aanvraag niet leidt tot een transactie, worden uw persoons- en objectgegevens uiterlijk 12 maanden na het laatste contact verwijderd — of direct op uw eerste verzoek. Alle gegevens worden verwerkt op servers binnen de Europese Economische Ruimte (EER).",
          ],
        },
        {
          heading: "5. Uw rechten onder de AVG",
          paragraphs: [
            "U heeft te allen tijde het recht op inzage, rectificatie, verwijdering ('recht op vergetelheid'), beperking van de verwerking en overdraagbaarheid van uw gegevens. Daarnaast heeft u het recht om een klacht in te dienen bij de Autoriteit Persoonsgegevens.",
          ],
        },
      ],
      contactBox: {
        title: "Verwerkingsverantwoordelijke & Privacycontact",
        entity: "Huurbaken Residential Acquisitions GmbH / B.V. (i.o.)",
        address: "Kantoor Benelux: Herengracht 420, Amsterdam · Hoofdkantoor: Frankfurt am Main, Duitsland",
        email: "privacy@huurbaken.eu",
        note: "Opmerking: Dit betreft een AVG/GDPR-conform sjabloon voor de Huurbaken-webapplicatie. Vervang de statutaire entiteitsgegevens door de definitieve KvK- en Handelsregistergegevens vóór livegang.",
      },
    },
    footer: {
      description:
        "Directe institutionele koper van verhuurde woningen, beleggingspanden en woonportefeuilles. Duits kapitaal, Nederlandse marktkennis en blijvende zekerheid voor uw huurders.",
      originBadge: "DACH-kapitaal · Actief in NL & Benelux",
      navTitle: "Navigatie",
      legalTitle: "Juridisch & Zekerheid",
      brandKitLink: "Brand Kit & Logo's",
      contactTitle: "Acquisitiedesk",
      directDesk: "acquisitie@huurbaken.eu",
      hours: "Ma – Vr · 08:30 – 18:00 CET · Reactie binnen 48 uur",
      offices: "Amsterdam & Frankfurt am Main",
      copyright: "© 2026 Huurbaken. Alle rechten voorbehouden.",
      builtByPrefix: "Ontwikkeld door",
      authorModal: {
        eyebrow: "Ontwikkeld door",
        nameLabel: "Naam",
        phoneLabel: "Telefoonnummer",
        callAction: "Direct bellen",
        copyPhone: "Kopieer nummer",
        copiedPhone: "Gekopieerd",
        closeLabel: "Sluiten",
      },
      disclaimer: "100% off-market · Geen makelaarskosten · AVG/GDPR-conform",
    },
    mobileStickyCta: {
      label: "Direct verkopen zonder makelaar",
      sublabel: "Vrijblijvend bod binnen 48 uur",
      button: "Bod aanvragen",
    },
    brandKit: {
      eyebrow: "Merkidentiteit & Richtlijnen",
      title: "Huurbaken Brand Kit",
      lead: "Overzicht van de speciaal ontworpen merkidentiteit voor Huurbaken — inclusief downloadbare PNG-logo's, exacte kleurcodes en typografie voor institutionele rust en vertrouwen.",
      logoTitle: "Logo & Favicon (PNG)",
      logoSubtitle:
        "Geometrisch monogram dat een hellend dak combineert met een vuurtorenlichtstraal (baken) als symbool voor een veilige haven bij directe verkoop.",
      lightSurface: "Lichte achtergrond (Warm Alabaster)",
      darkSurface: "Donkere achtergrond (Deep Slate Navy)",
      faviconLabel: "512×512 Favicon Monogram",
      downloadLogo: "Download huurbaken-logo.png",
      downloadFavicon: "Download favicon.png",
      colorsTitle: "Kleurenpalet",
      colorsSubtitle:
        "Klik op een kleurstaal om de exacte hex-code direct naar uw klembord te kopiëren.",
      copyHex: "Kopieer",
      copiedHex: "Gekopieerd",
      typographyTitle: "Typografie (Google Fonts)",
      typographySubtitle:
        "Architecturale helderheid in koppen gecombineerd met uitstekende leesbaarheid voor financiële cijfers en formulieren.",
      headingsRole: "Koppen & Display · Weights 500–800",
      bodyRole: "Broodtekst, UI & Financiële cijfers · Weights 400–600",
      sampleHeading: "Een veilig baken voor uw verhuurd woonvastgoed.",
      sampleBody:
        "€180M+ aangekocht · 48 uur vrijblijvend bod · 0% makelaarscourtage · 100% huurderscontinuïteit.",
    },
    contact: {
      eyebrow: "Direct Contact",
      title: "Spreek vertrouwelijk met onze acquisitiedesk",
      lead: "Heeft u een vraag over de directe verkoop van uw verhuurde woning, een portefeuille of een notariële planning? Laat uw gegevens achter — wij reageren discreet binnen één werkdag.",
      deskTitle: "Acquisitiedesk Benelux & DACH",
      deskSubtitle:
        "Persoonlijk contact met ons eigen acquisitieteam — nooit via externe tussenpersonen of callcenters.",
      offices: [
        {
          city: "Amsterdam",
          role: "Benelux Acquisitiekantoor",
          address: "Herengracht 420, 1017 BZ Amsterdam, Nederland",
        },
        {
          city: "Frankfurt am Main",
          role: "Hoofdkantoor & Kapitaalbeheer",
          address: "Taunusanlage 8, 60329 Frankfurt am Main, Duitsland",
        },
      ],
      directChannels: {
        emailLabel: "E-mail acquisitiedesk",
        emailValue: "acquisitie@huurbaken.eu",
        phoneLabel: "Directe lijn (illustratief)",
        phoneValue: "+31 (0)20 894 1240",
        hoursLabel: "Bereikbaarheid",
        hoursValue: "Ma – Vr · 08:30 – 18:00 CET",
      },
      valuationBox: {
        title: "Liever direct een indicatief bod?",
        description:
          "Vul in 2 minuten onze 3-stappen waardebepaling in voor een vrijblijvend bod binnen 48 uur.",
        cta: "Naar 3-stappen waardebepaling",
      },
      formTitle: "Stuur een vertrouwelijk bericht",
      formSubtitle:
        "Uw aanvraag valt onder strikte AVG-geheimhouding en wordt direct toegewezen aan een senior acquisitiemanager.",
      topicLabel: "Onderwerp van uw bericht",
      topics: [
        { key: "property_sale", label: "Verhuurd pand verkopen" },
        { key: "portfolio", label: "Portefeuille / Familiebezit" },
        { key: "advisor", label: "Notaris / Adviseur" },
        { key: "general", label: "Algemene vraag" },
      ],
      fields: {
        fullName: "Volledige naam",
        fullNamePlaceholder: "Bijv. M. van den Berg",
        email: "E-mailadres",
        emailPlaceholder: "naam@voorbeeld.nl",
        phone: "Telefoonnummer (optioneel)",
        phonePlaceholder: "+31 6 1234 5678",
        message: "Uw bericht of toelichting",
        messagePlaceholder:
          "Vertel kort waar wij u mee kunnen helpen (bijv. plaats, aantal eenheden of gewenst terugbelmoment)...",
        consentPrefix:
          "Ik ga akkoord met de vertrouwelijke verwerking van mijn gegevens volgens het ",
        consentLink: "privacybeleid (AVG)",
        consentSuffix: ".",
      },
      submit: "Verstuur vertrouwelijk bericht",
      submitting: "Bericht verzenden...",
      validation: {
        nameRequired: "Vul uw volledige naam in.",
        emailRequired: "Vul een geldig e-mailadres in.",
        messageRequired: "Schrijf een kort bericht van minimaal 10 tekens.",
        consentRequired: "Bevestig dat u akkoord gaat met het privacybeleid.",
        serverError:
          "Er ging iets mis bij het verzenden. Controleer uw velden en probeer het opnieuw.",
      },
      confirmation: {
        badge: "Bericht ontvangen",
        title: "Dank u wel — wij nemen binnen één werkdag contact op",
        subtitle:
          "Uw bericht is vertrouwelijk geregistreerd bij onze acquisitiedesk. Een vaste contactpersoon neemt spoedig contact met u op.",
        referenceLabel: "Referentie",
        copyReference: "Kopieer",
        copiedReference: "Gekopieerd",
        note: "Let op: dit is een demonstratie-invoer (testgegevens) zonder opslag van persoonsgegevens.",
        sendAnother: "Nieuw bericht sturen",
      },
    },
    howItWorksPage: {
      eyebrow: "Onze Werkwijze",
      title: "Van eerste aanvraag tot zekere notariële overdracht — stap voor stap",
      lead: "Het verkopen van verhuurd woonvastgoed hoeft geen maandenlang traject vol bezichtigingen en onzekere financiering te zijn. Ontdek hoe Huurbaken iedere transactie snel, discreet en transparant afwikkelt.",
      roadmapEyebrow: "Transactietijdlijn",
      roadmapTitle: "Vier overzichtelijke fases, één vast aanspreekpunt",
      roadmapSubtitle:
        "U bepaalt het tempo. Van een eerste indicatie binnen 48 uur tot een notariële levering binnen 21 dagen of op een door u gekozen datum.",
      phases: [
        {
          step: "01",
          timing: "Dag 1 · 2 minuten",
          title: "Discrete aanmelding van uw kerngegevens",
          description:
            "Via ons korte formulier of een vertrouwelijk gesprek deelt u het objecttype, de locatie, het aantal eenheden en de indicatieve kale jaarhuur.",
          ownerEffort: "Geen taxatie of documenten nodig voor een eerste indicatie.",
          huurbakenHandles: "Directe toewijzing aan een senior acquisitiemanager.",
        },
        {
          step: "02",
          timing: "Binnen 48 uur",
          title: "Transparant, vrijblijvend indicatief bod",
          description:
            "Wij analyseren kadastrale gegevens, referentietransacties en actuele huurstroom op afstand en sturen u een helder onderbouwd voorstel.",
          ownerEffort: "In alle rust beoordelen — volledig vrijblijvend.",
          huurbakenHandles: "Markt- en rendementsanalyse op basis van eigen data.",
        },
        {
          step: "03",
          timing: "Week 1 – 2",
          title: "Eén discrete opname & snelle due diligence",
          description:
            "Bij interesse plannen wij één korte, onopvallende opname in overleg met u en controleren onze juristen de huurovereenkomsten en eigendomsstukken.",
          ownerEffort: "Geen open huizen of herhaalde bezichtigingen.",
          huurbakenHandles: "Volledige juridische toetsing en concept-koopakte.",
        },
        {
          step: "04",
          timing: "Vanaf dag 21",
          title: "Ondertekening zonder financieringsvoorbehoud & notaris",
          description:
            "Wij tekenen zonder voorbehoud van financiering. De levering en uitbetaling verlopen via een Nederlandse notaris naar keuze op uw voorkeursdatum.",
          ownerEffort: "U kiest de passeerdatum passend bij uw fiscale planning.",
          huurbakenHandles: "Notariële afwikkeling én nette kennismaking met huurders.",
        },
      ],
      docsEyebrow: "Documentatie",
      docsTitle: "Wat heeft u wanneer nodig?",
      docsSubtitle:
        "Wij houden de administratieve last voor u minimaal. Voor een eerste indicatief bod hoeft u nog geen enkel dossier aan te leveren.",
      stageInitial: {
        badge: "Stap 1 · Voor uw 48-uurs bod",
        title: "Alleen de basisgegevens",
        subtitle: "Geen bijlagen of uitgebreide spreadsheets nodig om te starten.",
        items: [
          "Type verhuurd object (appartement, woning, pand of portefeuille)",
          "Plaatsnaam of postcode en globaal aantal eenheden",
          "Indicatieve kale jaarhuur en gewenste overdrachtstermijn",
          "Uw voorkeur voor vertrouwelijk contact",
        ],
      },
      stageClosing: {
        badge: "Stap 2 · Vóór definitieve koopakte",
        title: "Standaard eigendoms- & huurstukken",
        subtitle: "Ons team helpt u desgewenst met het verzamelen bij de notaris of VvE.",
        items: [
          "Kopieën van lopende huurovereenkomsten en actuele huurlijst",
          "Recente VvE-stukken (indien het een appartementsrecht betreft)",
          "Beschikbaar energielabel of eventuele erfpachtvoorwaarden",
          "Overzicht van waarborgsommen voor de notariële afrekening",
        ],
      },
      guaranteesEyebrow: "Onze Belofte",
      guaranteesTitle: "Waarom ons proces rust geeft aan verhuurders",
      guarantees: [
        {
          key: "discretion",
          title: "100% Off-Market Discretie",
          description:
            "Geen bord in de tuin, geen plaatsing op Funda en geen enkel contact met uw huurders zonder uw voorafgaande schriftelijke toestemming.",
        },
        {
          key: "certainty",
          title: "Zekerheid uit Eigen Kapitaal",
          description:
            "Dankzij langjarig Duits institutioneel vermogen kopen wij zonder bankfinanciering en zonder financieringsvoorbehoud.",
        },
        {
          key: "tenants",
          title: "Respectvolle Overgang voor Huurders",
          description:
            "Bestaande huurcontracten blijven 100% onaangetast en wij verzorgen een persoonlijke, zorgvuldige introductie na overdracht.",
        },
      ],
      ctaTitle: "Klaar voor een vrijblijvende eerste indicatie?",
      ctaSubtitle:
        "Deel binnen twee minuten uw basisgegevens en ontvang binnen 48 uur een transparant voorstel.",
      ctaButton: "Start 3-stappen waardebepaling",
    },
  },
  en: {
    meta: {
      siteName: "Huurbaken",
      tagline: "Direct acquisition of tenanted residential real estate",
    },
    nav: {
      home: "Home",
      howItWorks: "How It Works",
      about: "About Us",
      transactions: "Transactions",
      contact: "Contact",
      privacy: "Privacy & GDPR",
      cta: "Request Non-Binding Offer",
      languageLabel: "Language",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      badge: "German Institutional Capital · Active across the Netherlands & Benelux",
      badgeMobile: "German Capital · NL & Benelux",
      corridor: "Frankfurt am Main · Amsterdam · Utrecht · Rotterdam",
      deskStatus: "Acquisition desk active · 48h direct response",
      headline:
        "Sell your rented property directly — without tenant disruption or broker fees",
      subheadline:
        "Huurbaken acquires tenanted apartments, residential buildings, and portfolios directly from equity. Fully discreet, free of financing contingencies, and with 100% continuity for your sitting tenants.",
      primaryCta: "Receive an Offer Within 48h",
      secondaryCta: "Explore Sample Acquisitions",
      reassurance: [
        "Direct principal buyer — zero broker commission",
        "No disruptive public viewings for your tenants",
        "Purchased 'as-is', including properties needing renovation",
      ],
      widgetEyebrow: "Step 1 of 3 · Direct Valuation",
      widgetTitle: "What type of rented property are you looking to sell?",
      widgetSubtitle:
        "Select your property type to receive a transparent, non-binding indicative offer within 48 hours.",
      widgetFooter: "100% confidential · Non-binding · 0% broker fee",
      widgetContinue: "Continue to Step 2",
    },
    trustStrip: {
      label: "Institutional capital strength, discreet personal execution",
      metrics: [
        {
          value: "€180M+",
          label: "Acquired Volume",
          detail: "Long-term residential holdings across DACH & Benelux",
        },
        {
          value: "48h",
          label: "Non-Binding Offer",
          detail: "Transparent valuation grounded in rental cash flows",
        },
        {
          value: "0%",
          label: "Broker Commission",
          detail: "Direct off-market purchase with zero listing fees",
        },
        {
          value: "100%",
          label: "Tenant Continuity",
          detail: "Existing lease agreements fully honored and protected",
        },
      ],
    },
    howItWorks: {
      eyebrow: "How It Works",
      title: "Three transparent steps to a certain notary transfer",
      subtitle:
        "No months-long public listings, no uncertain buyer mortgages. We run a disciplined, discreet institutional acquisition process tailored to your schedule.",
      steps: [
        {
          number: "01",
          title: "Submit property details",
          duration: "2 minutes",
          description:
            "Share your property type, city or postal code, unit count, and approximate annual rental income via our short form. Strict confidentiality applies from the very first step.",
        },
        {
          number: "02",
          title: "Transparent valuation within 48h",
          duration: "Within 48 hours",
          description:
            "Our acquisition specialists underwrite your asset against live market benchmarks and lease fundamentals, returning a clear, non-binding indicative offer.",
        },
        {
          number: "03",
          title: "Direct notary transfer on your timeline",
          duration: "On your schedule",
          description:
            "Following a single discreet inspection, we execute the purchase agreement without financing contingencies. You select the notary closing date that fits your plans.",
        },
      ],
    },
    showcase: {
      eyebrow: "Inside Our Stewardship Approach",
      title: "Long-term European property stewardship in focus",
      subtitle:
        "We never acquire for short-term flipping. Every building enters a permanent portfolio dedicated to architectural preservation and resident continuity.",
      badge: "Visual Walkthrough · DACH & Benelux",
      playLabel: "Resume reel",
      pauseLabel: "Pause reel",
      ctaLabel: "Explore our philosophy",
      chapters: [
        {
          id: "beacon",
          number: "01",
          tag: "Safe Harbor",
          title: "Quiet continuity for landlords and sitting tenants",
          caption:
            "Discreet off-market acquisition of established residential buildings with zero public listings or disruptive open houses.",
          location: "Amsterdam & Utrecht · Residential",
          metric: "100% tenant continuity",
          image: "/images/showcase-stewardship.jpg",
        },
        {
          id: "capital",
          number: "02",
          tag: "German Equity",
          title: "Institutional certainty with zero mortgage contingencies",
          caption:
            "Funded from long-term German institutional family capital, ensuring every agreed notary closing executes on time.",
          location: "DACH & Benelux · Bestandshalter",
          metric: "€180M+ portfolio",
          image: "/images/about-portfolio.jpg",
        },
        {
          id: "stewardship",
          number: "03",
          tag: "ESG Stewardship",
          title: "Purchased 'as-is' and upgraded for the next generation",
          caption:
            "We absorb deferred maintenance and energy-efficiency upgrades post-closing while honoring historic neighborhood character.",
          location: "Randstad & regional hubs",
          metric: "Closings from 21 days",
          image: "/images/property-multifamily.jpg",
        },
      ],
    },
    sellerSituations: {
      eyebrow: "Typical Seller Situations",
      title: "When landlords turn to a direct institutional buyer",
      subtitle:
        "Every owner's timeline is unique. We structure speed, confidentiality, and notary handover around your exact objectives.",
      items: [
        {
          key: "tax",
          title: "Box 3 & fiscal restructuring",
          description:
            "Clean execution ahead of tax reference dates with flexible notary scheduling and assured liquidity.",
        },
        {
          key: "succession",
          title: "Estate & generational succession",
          description:
            "Frictionless divestment for heirs or family offices seeking a decisive closing without technical warranties.",
        },
        {
          key: "retirement",
          title: "Stepping back from active management",
          description:
            "Ideal for private landlords retiring from day-to-day management while ensuring long-term tenants remain protected.",
        },
        {
          key: "esg",
          title: "Sustainability & regulatory capex",
          description:
            "Avoid energy-upgrade capital burdens and shifting rent regulations — we purchase 'as-is' and fund long-term ESG improvements.",
        },
      ],
    },
    comparison: {
      eyebrow: "Huurbaken Direct Sale vs. Traditional Real Estate Agent",
      title: "Why landlords choose a direct sale to Huurbaken",
      subtitle:
        "Selling tenanted residential real estate demands discretion and certainty of execution. Compare our direct acquisition model against a conventional brokerage process.",
      columnCriterion: "Criterion",
      columnHuurbaken: "Huurbaken Direct Sale",
      columnBroker: "Traditional Real Estate Agent",
      recommendedBadge: "Built for tenanted assets",
      rows: [
        {
          criterion: "Viewings & tenant peace of mind",
          huurbaken: "Single brief, discreet inspection — zero tenant disruption",
          broker: "Repeated public viewings disturbing sitting tenants",
        },
        {
          criterion: "Broker fees & marketing costs",
          huurbaken: "0% commission, zero upfront or listing fees",
          broker: "1.5% to 2.5% commission plus VAT and marketing expenses",
        },
        {
          criterion: "Financing certainty",
          huurbaken: "German institutional equity — no financing contingencies",
          broker: "Often dependent on bank underwriting (6–10 weeks of uncertainty)",
        },
        {
          criterion: "Discretion & confidentiality",
          huurbaken: "100% off-market, never advertised publicly",
          broker: "Public online portals visible to neighbors and tenants",
        },
        {
          criterion: "Property condition",
          huurbaken: "Bought 'as-is' — no repairs or upgrades required",
          broker: "Frequent price renegotiations after technical surveys",
        },
        {
          criterion: "Time to notary closing",
          huurbaken: "From 21 days, or flexible to match your tax calendar",
          broker: "Typically 4 to 8 months with fall-through risk",
        },
      ],
    },
    whatWeBuy: {
      eyebrow: "What We Buy",
      title: "Rented residential properties tailored to our long-term mandate",
      subtitle:
        "From a single tenanted apartment to multi-asset residential portfolios in the Randstad and resilient urban centers. We buy to hold for the long term.",
      note: "Unsure whether your asset fits our criteria (e.g., energy label E–G, ground lease, or mixed-use)? Submit your details without obligation — our team reviews every dossier individually.",
      categories: [
        {
          key: "apartments",
          title: "Rented Apartments & Houses",
          badge: "1 – 3 units",
          description:
            "Both regulated and free-market tenanted apartments and houses, including indefinite-term leases and HOA (VvE) governed properties.",
          specs: [
            "Indefinite lease agreements welcomed",
            "Regulated (mid/social rent) & free-market",
            "Seamless assumption of HOA documentation",
          ],
        },
        {
          key: "multifamily",
          title: "Multi-Family & Investment Buildings",
          badge: "4 – 50+ units",
          description:
            "Complete residential blocks, stacked townhomes, and urban apartment buildings in established neighborhoods.",
          specs: [
            "Subdivided and unsubdivided titles",
            "Fully or partially tenanted assets",
            "Rapid in-house legal due diligence",
          ],
        },
        {
          key: "mixed",
          title: "Mixed-Use Properties",
          badge: "Residential + Ground Floor",
          description:
            "Inner-city properties combining a ground-floor commercial unit with upper-level rented apartments (minimum 60% residential area).",
          specs: [
            "Predominantly residential focus",
            "Pre-war and historic urban architecture",
            "Discreet transition for all occupants",
          ],
        },
        {
          key: "renovation",
          title: "Properties Requiring Renovation",
          badge: "Sold 'as-is'",
          description:
            "Assets with deferred maintenance, aging building systems, or lower energy ratings. We take over the entire capex and sustainability roadmap.",
          specs: [
            "Energy labels D, E, F, or G accepted",
            "Zero pre-sale refurbishment needed",
            "Tenant-friendly ESG upgrades post-closing",
          ],
        },
      ],
    },
    valuation: {
      eyebrow: "Interactive Offer Request",
      title: "Request your non-binding offer in under 2 minutes",
      subtitle:
        "Complete the three brief steps below. Your inputs stay preserved even if you switch between NL and EN.",
      sideTitle: "The Huurbaken commitment",
      sidePoints: [
        "Personal underwriting by a senior acquisition manager — never an automated teaser quote.",
        "Clear, indicative non-binding offer delivered within 48 hours.",
        "Zero financing contingencies backed by German institutional equity.",
        "Strict GDPR confidentiality: we never contact your tenants without explicit written consent.",
      ],
      sideCapitalNote:
        "DACH & Benelux Buy-and-Hold Mandate · No flipping or speculative resale",
      stepLabel: "Step",
      steps: [
        {
          id: 1,
          shortTitle: "Property Type",
          title: "Select your rented property type",
          description:
            "Choose the category that best describes the asset you wish to sell.",
        },
        {
          id: 2,
          shortTitle: "Key Details",
          title: "Location, size & rental income",
          description:
            "These core figures allow us to prepare a grounded, realistic indicative offer.",
        },
        {
          id: 3,
          shortTitle: "Contact Details",
          title: "Where should we send your indicative offer?",
          description:
            "We will reach out discreetly using your preferred contact details only.",
        },
      ],
      propertyTypes: [
        {
          key: "apartment",
          label: "Single rented apartment",
          subtitle: "Individual apartment unit with sitting tenant(s)",
          unitsHint: "Typically 1 unit",
        },
        {
          key: "house",
          label: "Rented house",
          subtitle: "Single-family house, townhouse, or detached rental home",
          unitsHint: "1 – 2 units",
        },
        {
          key: "multifamily",
          label: "Multi-family building",
          subtitle: "Residential investment building with multiple units",
          unitsHint: "3 – 25 units",
        },
        {
          key: "portfolio",
          label: "Portfolio",
          subtitle: "Multiple buildings or a diversified residential portfolio",
          unitsHint: "10+ units",
        },
      ],
      fields: {
        cityOrPostal: "City or Postal Code",
        cityPlaceholder: "e.g. Utrecht or 3511 AB",
        units: "Number of units",
        unitsPlaceholder: "e.g. 4",
        annualRent: "Approximate annual net rent (€)",
        annualRentPlaceholder: "e.g. 58000",
        annualRentHelper:
          "A close estimate (kale jaarhuur) is sufficient for an initial valuation.",
        timeline: "Desired handover timeline",
        timelines: [
          { key: "asap", label: "As soon as possible (within 30 days)" },
          { key: "1_3_months", label: "Within 1 – 3 months" },
          { key: "3_6_months", label: "Within 3 – 6 months" },
          { key: "flexible", label: "Flexible / exploratory" },
        ],
        fullName: "Full name",
        fullNamePlaceholder: "e.g. M. van den Berg",
        email: "Email address",
        emailPlaceholder: "name@example.com",
        phone: "Phone number",
        phonePlaceholder: "+31 6 1234 5678",
        notes: "Optional notes (e.g. energy label, maintenance, HOA)",
        notesPlaceholder:
          "Share any relevant details such as ground lease, lease structure, or confidentiality preferences...",
        privacyConsentPrefix: "I agree to the confidential processing of my data in accordance with the ",
        privacyConsentLink: "Privacy Policy (GDPR)",
        privacyConsentSuffix: ".",
      },
      estimatePreview: {
        label: "Preliminary indicative range",
        sublabel: "Subject to rent roll review and asset underwriting",
        basedOn: "Based on your entered annual rent",
        brokerSavingsLabel: "Estimated broker commission saved",
        brokerSavingsNote: "vs. ~2% incl. VAT at 0% fee",
      },
      buttons: {
        back: "Previous step",
        next: "Next step",
        submit: "Request Non-Binding Offer",
        submitting: "Submitting request...",
        newRequest: "Submit another property",
      },
      validation: {
        selectPropertyType: "Please select a property type first.",
        cityRequired: "Please enter a city or postal code.",
        unitsRequired: "Please enter a valid number of units (minimum 1).",
        rentRequired: "Please enter an approximate annual rental income.",
        nameRequired: "Please enter your full name.",
        emailRequired: "Please enter a valid email address.",
        phoneRequired: "Please enter a reachable phone number.",
        consentRequired: "Please confirm you accept the privacy policy.",
      },
      confirmation: {
        badge: "Request Received",
        title: "You will receive an indicative non-binding offer within 48 hours",
        subtitle:
          "Thank you. Your property details have been logged discreetly with our acquisition desk. A dedicated specialist is reviewing your submission.",
        referenceLabel: "Reference ID",
        copyReference: "Copy reference",
        copiedReference: "Copied",
        summaryTitle: "Submission Summary",
        nextStepsTitle: "What happens next?",
        nextSteps: [
          {
            time: "Today",
            title: "Desktop underwriting & land registry check",
            desc: "We verify location fundamentals and recent comparable transactions remotely.",
          },
          {
            time: "Within 24 hours",
            title: "Brief confidential call (only if needed)",
            desc: "If any clarifications on lease terms or ownership structure help sharpen our offer.",
          },
          {
            time: "Within 48 hours",
            title: "Written indicative non-binding offer",
            desc: "You receive a clear valuation proposal alongside a proposed closing timeline.",
          },
        ],
        confidentialityNote:
          "Note: This is an interactive demonstration flow (test data only) without persistent PII storage. In production, submissions are encrypted and routed directly to Huurbaken's acquisition desk.",
      },
      serverError:
        "Something went wrong while submitting your request. Please verify your details and try again.",
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Clear answers for landlords and property owners",
      subtitle:
        "Selling tenanted property touches legal, fiscal, and human priorities. Here are the questions landlords ask us most.",
      items: [
        {
          question: "What happens to my existing tenants after the sale?",
          answer:
            "Under Dutch law, existing leases always transfer with the property ('koop breekt geen huur'), and Huurbaken goes even further. As a long-term buy-and-hold owner, we acquire your property specifically to steward it responsibly. Existing leases, rent terms, and tenant protections remain 100% intact, followed by a respectful introduction after notary closing.",
        },
        {
          question: "How do the notary transfer and tax timing work?",
          answer:
            "Closing is executed through a Dutch civil-law notary of your choice on a date aligned with your estate or Box 3 tax planning. Because we do not rely on bank mortgages, we can close in as little as 21 days or schedule a deferred handover. Security deposits and pro-rated rent are settled transparently on the notary statement.",
        },
        {
          question: "Is my inquiry kept strictly confidential?",
          answer:
            "Yes. We operate 100% off-market. Your property is never listed online, and we never contact tenants, neighbors, or HOA managers without your explicit prior written approval. Every file is handled under strict EU GDPR confidentiality.",
        },
        {
          question: "Do you buy properties with deferred maintenance or low energy ratings?",
          answer:
            "Yes. Many private landlords choose to divest ahead of sustainability requirements, regulatory shifts, or major capex cycles. We buy properties strictly 'as-is' and assume full responsibility for future renovation and energy-efficiency upgrades.",
        },
        {
          question: "How certain is Huurbaken's financing?",
          answer:
            "Huurbaken is backed by long-term German institutional family and pension capital. As a result, we acquire without financing contingencies and without dependence on local bank credit committees. Once we sign after our concise due diligence, closing is assured.",
        },
        {
          question: "Am I obligated to sell after requesting an offer?",
          answer:
            "Not at all. Requesting an indicative valuation is completely free and non-binding. You decide on your own terms whether our offer aligns with your objectives, with zero fees if you choose not to proceed.",
        },
      ],
    },
    trustBadges: {
      eyebrow: "Safeguards & Credentials",
      title: "Institutional guarantees on every transfer",
      subtitle:
        "Every transaction is executed under strict Dutch and German legal, financial, and data-protection standards.",
      badges: [
        {
          key: "notary",
          tag: "Notary Escrow",
          title: "Dutch Civil-Law Notary Closing",
          description:
            "Title transfer and settlement run exclusively through a Dutch civil-law notary of your choice and regulated escrow account.",
        },
        {
          key: "gdpr",
          tag: "EU GDPR / AVG",
          title: "100% Off-Market & GDPR Compliant",
          description:
            "Strict confidentiality with EEA data hosting — we never contact sitting tenants or third parties without written consent.",
        },
        {
          key: "equity",
          tag: "Principal Equity",
          title: "German Institutional Capital",
          description:
            "Direct equity acquisitions with zero bank financing contingencies and verifiable proof of funds prior to signing.",
        },
        {
          key: "tenants",
          tag: "Buy-and-Hold",
          title: "Protected Tenant Continuity",
          description:
            "Existing lease agreements remain 100% intact — safeguarded by Dutch tenancy law and our long-term stewardship mandate.",
        },
      ],
      ctaLabel: "Request Non-Binding Offer",
    },
    about: {
      eyebrow: "About Huurbaken",
      title: "German institutional rigor, Dutch residential insight — a safe harbor for your asset",
      lead: "Huurbaken is a specialized residential real estate principal rooted in Germany with a dedicated acquisition mandate across the Netherlands and Benelux. We give private landlords and family offices a direct, discreet exit without market friction.",
      crossBorderBadge: "DACH Capital · Benelux Expertise",
      storyTitle: "Our long-term buy-and-hold philosophy",
      storyParagraphs: [
        "The name Huurbaken combines 'huur' (rent) and 'baken' (beacon) — reflecting our role as a steady harbor in an evolving rental landscape. Changing Box 3 taxation, sustainability mandates, and tighter tenancy regulations have made managing rented property increasingly demanding for private owners.",
        "While many buyers focus on short-term breakup strategies, Huurbaken follows the German 'Bestandshalter' tradition: we acquire tenanted homes and multi-family buildings to hold for decades, maintaining architectural quality and investing steadily in energy performance.",
        "For ethical landlords, that delivers dual peace of mind: institutional transaction certainty with zero intermediaries, and the assurance that long-standing tenants remain in safe, responsible hands.",
      ],
      pillarsTitle: "Three pillars of our approach",
      pillars: [
        {
          title: "German institutional equity — zero contingencies",
          description:
            "Every acquisition is funded from long-term German institutional capital. No bank delays, no fall-through risk, and verifiable proof of funds before signing.",
        },
        {
          title: "Stewardship for tenants & buildings",
          description:
            "We view sitting tenants as long-term stakeholders. Lease contracts remain fully respected, and sustainability improvements are executed thoughtfully.",
        },
        {
          title: "Discreet, streamlined execution",
          description:
            "One dedicated acquisition lead from initial valuation to notary deed. Zero public listings, 0% broker commission, and complete flexibility on your handover date.",
        },
      ],
      criteriaEyebrow: "Acquisition Mandate",
      criteriaTitle: "Our investment criteria at a glance",
      criteriaSubtitle:
        "Clear parameters enable us to provide a decisive indicative valuation within 48 hours.",
      criteria: [
        {
          label: "Ticket Size",
          value: "€250,000 – €25,000,000",
          detail: "From single rented apartments to multi-asset family portfolios",
        },
        {
          label: "Geographic Focus",
          value: "Netherlands, Randstad & Strong Cities",
          detail: "Plus border corridors and selective DACH/Benelux metropolitan areas",
        },
        {
          label: "Asset Classes",
          value: "Residential & Mixed-Use (≥ 60% Resi)",
          detail: "Apartments, houses, multi-family blocks, and ground-floor retail + residential",
        },
        {
          label: "Occupancy & Condition",
          value: "Tenanted (Indefinite) · As-Is",
          detail: "Both regulated and free-market leases; deferred maintenance welcomed",
        },
      ],
      ctaTitle: "Curious what your rented property is worth today?",
      ctaSubtitle:
        "Receive a discreet, non-binding indicative offer within 48 hours directly from our acquisition team.",
      ctaButton: "Start Valuation",
    },
    transactions: {
      eyebrow: "Recent Acquisitions",
      title: "Selected examples of direct off-market transfers",
      lead: "Representative case studies illustrating how we help landlords close cleanly, quickly, and with complete continuity for sitting tenants.",
      disclaimerTitle: "Illustrative Sample Acquisitions (Test Data)",
      disclaimerText:
        "The case studies below are illustrative sample transactions presented to demonstrate Huurbaken's acquisition criteria, execution speed, and buy-and-hold approach. Actual seller dossiers remain strictly confidential.",
      filters: {
        all: "All Acquisitions",
        multifamily: "Multi-Family",
        residential: "Residential",
        mixed_use: "Mixed-Use",
        portfolio: "Portfolios",
      },
      labels: {
        units: "Asset Size",
        closingSpeed: "To Notary",
        yearBuilt: "Year Built",
        condition: "Condition at Closing",
        illustrativeTag: "Illustrative Case",
      },
      items: [
        {
          id: "utrecht-12-unit",
          category: "multifamily",
          title: "12-Unit Residential Building — City Center East",
          city: "Utrecht",
          region: "Randstad, NL",
          units: "12 apartments",
          closingSpeed: "21 days to notary",
          yearBuilt: "1934",
          condition: "Energy Label E · As-is",
          summary:
            "A private family investor sought a discreet divestment prior to the new fiscal year without unsettling long-term residents. Completed in three weeks with zero financing contingencies.",
          highlights: [
            "0% broker commission paid by seller",
            "All 12 existing leases continued without alteration",
            "Post-closing energy upgrade roadmap assumed by Huurbaken",
          ],
        },
        {
          id: "rotterdam-6-unit",
          category: "residential",
          title: "6 Tenanted Upper & Lower Residences — Kralingen",
          city: "Rotterdam",
          region: "South Holland, NL",
          units: "6 units",
          closingSpeed: "28 days to notary",
          yearBuilt: "1928",
          condition: "Partial deferred maintenance",
          summary:
            "Estate divestment where heirs prioritized a frictionless, certain transfer without technical warranties or disruptive multi-round buyer viewings.",
          highlights: [
            "Single brief, discreet on-site inspection",
            "Zero pre-sale renovation required from the estate",
            "Coordinated directly with the estate's civil-law notary",
          ],
        },
        {
          id: "haarlem-mixed-use",
          category: "mixed_use",
          title: "Historic Mixed-Use Townhouse — City Center",
          city: "Haarlem",
          region: "North Holland, NL",
          units: "7 apartments + 1 retail plinth",
          closingSpeed: "32 days to notary",
          yearBuilt: "1912",
          condition: "Well-maintained · Heritage",
          summary:
            "Inner-city mixed-use asset with 78% residential share. The landlord specifically sought a capitalized long-term steward who would preserve the building intact.",
          highlights: [
            "100% off-market transaction with zero public exposure",
            "Both ground-floor retailer and 7 residential tenants retained",
            "Flexible notary closing aligned with reinvestment timeline",
          ],
        },
        {
          id: "eindhoven-portfolio",
          category: "portfolio",
          title: "Regional Residential Portfolio — Brainport & Brabant",
          city: "Eindhoven & 's-Hertogenbosch",
          region: "North Brabant, NL",
          units: "28 units (4 buildings)",
          closingSpeed: "35 days to notary",
          yearBuilt: "1968 – 1994",
          condition: "Mixed (Labels C through F)",
          summary:
            "Consolidated single-closing acquisition of four tenanted buildings for an entrepreneur unlocking liquidity for business succession.",
          highlights: [
            "Single unified purchase deed for all four properties",
            "No mortgage contingencies via institutional equity",
            "Seamless management transition for all 28 households",
          ],
        },
      ],
      ctaTitle: "Looking to discuss a property or portfolio discreetly?",
      ctaSubtitle:
        "Complete our 2-minute valuation request and receive an indicative offer within 48 hours.",
      ctaButton: "Request Non-Binding Offer",
    },
    privacy: {
      eyebrow: "Legal & Data Protection",
      title: "Privacy Policy (GDPR / AVG)",
      lastUpdated: "Last updated: December 2026",
      lead: "Discretion is foundational to our business. Huurbaken processes personal and property data strictly in compliance with the European General Data Protection Regulation (EU GDPR), the Dutch AVG, and the German BDSG.",
      sections: [
        {
          heading: "1. Data We Collect",
          paragraphs: [
            "When you request a non-binding valuation through our website or contact our acquisition desk, we collect only the data necessary to underwrite your property and respond to your inquiry:",
          ],
          bullets: [
            "Contact details: full name, email address, and telephone number.",
            "Property details: asset type, city or postal code, number of units, approximate annual rent, desired handover timeline, and optional notes.",
            "Essential technical preferences: strictly necessary browser preference storage for your selected interface language (NL/EN).",
          ],
        },
        {
          heading: "2. Purpose & Legal Basis",
          paragraphs: [
            "We process your data solely to prepare a non-binding indicative valuation, conduct pre-contractual discussions (Art. 6(1)(b) GDPR), and satisfy statutory anti-money-laundering / notary compliance duties if a transaction proceeds (Art. 6(1)(c) GDPR).",
            "Huurbaken never sells, rents, or shares landlord inquiries with external brokers, lead aggregators, or third-party marketers.",
          ],
        },
        {
          heading: "3. Confidentiality Toward Tenants & Third Parties",
          paragraphs: [
            "All submitted asset and rental information is treated as strictly confidential. We never contact sitting tenants, HOA administrators, or local counterparties without your explicit prior written consent.",
          ],
        },
        {
          heading: "4. Retention & European Data Hosting",
          paragraphs: [
            "If an inquiry does not result in a transaction, personal and asset records are deleted no later than 12 months after our last correspondence — or immediately upon your written request. All data is hosted exclusively within the European Economic Area (EEA).",
          ],
        },
        {
          heading: "5. Your Rights Under GDPR / AVG",
          paragraphs: [
            "You have the right at any time to request access, rectification, erasure ('right to be forgotten'), restriction of processing, or data portability. You also have the right to lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) or the relevant German supervisory authority.",
          ],
        },
      ],
      contactBox: {
        title: "Data Controller & Privacy Contact",
        entity: "Huurbaken Residential Acquisitions GmbH / B.V.",
        address: "Benelux Desk: Herengracht 420, Amsterdam · Headquarters: Frankfurt am Main, Germany",
        email: "privacy@huurbaken.eu",
        note: "Notice: This GDPR / AVG page is a compliance-ready placeholder for the Huurbaken web application. Replace statutory entity numbers with finalized KvK and Handelsregister registrations prior to production launch.",
      },
    },
    footer: {
      description:
        "Direct institutional acquirer of tenanted homes, multi-family buildings, and residential portfolios. German capital strength, Dutch market expertise, and lasting security for sitting tenants.",
      originBadge: "DACH Capital · Active in NL & Benelux",
      navTitle: "Navigation",
      legalTitle: "Legal & Governance",
      brandKitLink: "Brand Kit & Assets",
      contactTitle: "Acquisition Desk",
      directDesk: "acquisition@huurbaken.eu",
      hours: "Mon – Fri · 08:30 – 18:00 CET · 48h Offer Response",
      offices: "Amsterdam & Frankfurt am Main",
      copyright: "© 2026 Huurbaken. All rights reserved.",
      builtByPrefix: "Developed by",
      authorModal: {
        eyebrow: "Developed by",
        nameLabel: "Name",
        phoneLabel: "Phone Number",
        callAction: "Call Now",
        copyPhone: "Copy number",
        copiedPhone: "Copied",
        closeLabel: "Close",
      },
      disclaimer: "100% off-market · 0% broker commission · GDPR / AVG compliant",
    },
    mobileStickyCta: {
      label: "Sell directly · 0% commission",
      sublabel: "Non-binding offer within 48h",
      button: "Get Offer",
    },
    brandKit: {
      eyebrow: "Brand Identity & Guidelines",
      title: "Huurbaken Brand Kit",
      lead: "Complete visual identity system crafted for Huurbaken — including downloadable PNG logo and favicon assets, exact color hex codes, and typography pairings.",
      logoTitle: "Logo & Favicon (PNG)",
      logoSubtitle:
        "A geometric monogram merging a pitched residential roof with a lighthouse beacon beam (baken = beacon), symbolizing a safe harbor for landlords selling tenanted property.",
      lightSurface: "Light Surface (Warm Alabaster)",
      darkSurface: "Dark Surface (Deep Slate Navy)",
      faviconLabel: "512×512 Favicon Monogram",
      downloadLogo: "Download huurbaken-logo.png",
      downloadFavicon: "Download favicon.png",
      colorsTitle: "Color Palette",
      colorsSubtitle:
        "Click any color swatch below to copy its exact hex value directly to your clipboard.",
      copyHex: "Copy",
      copiedHex: "Copied",
      typographyTitle: "Typography (Google Fonts)",
      typographySubtitle:
        "Crisp European architectural authority in headings paired with tabular-numeric clarity for financial data and multi-step forms.",
      headingsRole: "Headings & Display · Weights 500–800",
      bodyRole: "Body, UI & Financial Figures · Weights 400–600",
      sampleHeading: "A safe harbor for your tenanted residential property.",
      sampleBody:
        "€180M+ acquired · 48h non-binding offer · 0% broker commission · 100% tenant continuity.",
    },
    contact: {
      eyebrow: "Direct Contact",
      title: "Speak confidentially with our acquisition desk",
      lead: "Have a question about selling a rented property directly, divesting a portfolio, or structuring a notary timeline? Leave your details and a senior team member will respond within one business day.",
      deskTitle: "Benelux & DACH Acquisition Desk",
      deskSubtitle:
        "Direct communication with our principal acquisition team — never external brokers or call centers.",
      offices: [
        {
          city: "Amsterdam",
          role: "Benelux Acquisition Office",
          address: "Herengracht 420, 1017 BZ Amsterdam, Netherlands",
        },
        {
          city: "Frankfurt am Main",
          role: "Headquarters & Capital Desk",
          address: "Taunusanlage 8, 60329 Frankfurt am Main, Germany",
        },
      ],
      directChannels: {
        emailLabel: "Acquisition Desk Email",
        emailValue: "acquisition@huurbaken.eu",
        phoneLabel: "Direct Line (Illustrative)",
        phoneValue: "+31 (0)20 894 1240",
        hoursLabel: "Office Hours",
        hoursValue: "Mon – Fri · 08:30 – 18:00 CET",
      },
      valuationBox: {
        title: "Looking for an indicative offer right away?",
        description:
          "Complete our 2-minute 3-step valuation flow to receive a non-binding offer within 48 hours.",
        cta: "Start 3-Step Valuation",
      },
      formTitle: "Send a confidential message",
      formSubtitle:
        "Your inquiry is handled under strict EU GDPR confidentiality and routed directly to a senior acquisition manager.",
      topicLabel: "Topic of your inquiry",
      topics: [
        { key: "property_sale", label: "Sell Rented Property" },
        { key: "portfolio", label: "Portfolio / Family Office" },
        { key: "advisor", label: "Notary / Advisor" },
        { key: "general", label: "General Inquiry" },
      ],
      fields: {
        fullName: "Full name",
        fullNamePlaceholder: "e.g. M. van den Berg",
        email: "Email address",
        emailPlaceholder: "name@example.com",
        phone: "Phone number (optional)",
        phonePlaceholder: "+31 6 1234 5678",
        message: "Your message or details",
        messagePlaceholder:
          "Briefly share how we can help (e.g. city, unit count, or preferred callback time)...",
        consentPrefix:
          "I agree to the confidential processing of my data in accordance with the ",
        consentLink: "Privacy Policy (GDPR)",
        consentSuffix: ".",
      },
      submit: "Send Confidential Message",
      submitting: "Sending message...",
      validation: {
        nameRequired: "Please enter your full name.",
        emailRequired: "Please enter a valid email address.",
        messageRequired: "Please enter a brief message (at least 10 characters).",
        consentRequired: "Please confirm you accept the privacy policy.",
        serverError:
          "Something went wrong while sending your message. Please check your inputs and try again.",
      },
      confirmation: {
        badge: "Message Received",
        title: "Thank you — we will respond within one business day",
        subtitle:
          "Your message has been logged discreetly with our acquisition desk. A dedicated contact person will reach out shortly.",
        referenceLabel: "Reference",
        copyReference: "Copy",
        copiedReference: "Copied",
        note: "Note: This is an interactive demonstration submission (test data only) with no persistent storage of personal data.",
        sendAnother: "Send another message",
      },
    },
    howItWorksPage: {
      eyebrow: "How It Works",
      title: "From initial inquiry to certain notary closing — step by step",
      lead: "Selling tenanted residential property does not have to take months of public viewings and uncertain bank approvals. See how Huurbaken executes every acquisition quickly, discreetly, and transparently.",
      roadmapEyebrow: "Transaction Roadmap",
      roadmapTitle: "Four structured phases, one dedicated acquisition lead",
      roadmapSubtitle:
        "You set the pace — from an indicative valuation within 48 hours to a direct notary transfer in as little as 21 days or on your preferred tax date.",
      phases: [
        {
          step: "01",
          timing: "Day 1 · 2 minutes",
          title: "Confidential submission of key details",
          description:
            "Share your property type, city or postal code, unit count, and approximate annual net rent via our short form or a discreet call.",
          ownerEffort: "Zero documents or formal appraisals needed upfront.",
          huurbakenHandles: "Immediate assignment to a senior acquisition manager.",
        },
        {
          step: "02",
          timing: "Within 48 hours",
          title: "Transparent, non-binding indicative offer",
          description:
            "We underwrite land registry records, comparable sales, and rental cash flows remotely and deliver a clear, grounded indicative valuation.",
          ownerEffort: "Review on your own terms — 100% free and non-binding.",
          huurbakenHandles: "Full desktop underwriting backed by live market data.",
        },
        {
          step: "03",
          timing: "Weeks 1 – 2",
          title: "Single discreet inspection & streamlined due diligence",
          description:
            "If our indicative price fits your expectations, we arrange one brief, low-profile site visit and our in-house legal team reviews the leases.",
          ownerEffort: "No open houses or repeated tenant disruption.",
          huurbakenHandles: "In-house legal review and draft purchase agreement.",
        },
        {
          step: "04",
          timing: "From Day 21",
          title: "Unconditional signing & Dutch civil-law notary closing",
          description:
            "We sign without financing contingencies. Title transfer and escrow payout run through a Dutch notary of your choice on your target date.",
          ownerEffort: "Select the handover date that matches your tax calendar.",
          huurbakenHandles: "Notary coordination and respectful tenant onboarding.",
        },
      ],
      docsEyebrow: "Documentation",
      docsTitle: "What do you need — and when?",
      docsSubtitle:
        "We keep administrative effort to an absolute minimum. You do not need to upload a single file to receive your 48-hour indicative offer.",
      stageInitial: {
        badge: "Stage 1 · For your 48h offer",
        title: "Just the essentials",
        subtitle: "No attachments or spreadsheets required to get started.",
        items: [
          "Property category (apartment, house, multi-family, or portfolio)",
          "City or postal code and approximate unit count",
          "Estimated annual net rent (kale jaarhuur) and desired timeline",
          "Your preferred confidential contact channel",
        ],
      },
      stageClosing: {
        badge: "Stage 2 · Ahead of final purchase deed",
        title: "Standard lease & title documents",
        subtitle: "Our team gladly assists in gathering records with your notary or HOA.",
        items: [
          "Copies of existing lease agreements and current rent roll",
          "Recent HOA (VvE) documents if selling an apartment right",
          "Available energy label or ground-lease terms (if applicable)",
          "Tenant deposit overview for transparent notary settlement",
        ],
      },
      guaranteesEyebrow: "Built-In Safeguards",
      guaranteesTitle: "Why landlords trust our direct acquisition process",
      guarantees: [
        {
          key: "discretion",
          title: "100% Off-Market Discretion",
          description:
            "No public portals, no signage, and never any outreach to sitting tenants or neighbors without your explicit written approval.",
        },
        {
          key: "certainty",
          title: "Direct Equity Certainty",
          description:
            "Backed by long-term German institutional capital, we execute without bank loans and without financing contingencies.",
        },
        {
          key: "tenants",
          title: "Respectful Tenant Transition",
          description:
            "Existing leases remain 100% intact and our property team provides a calm, respectful introduction after notary transfer.",
        },
      ],
      ctaTitle: "Ready for a transparent, non-binding valuation?",
      ctaSubtitle:
        "Share your core property details in two minutes and receive an indicative offer within 48 hours.",
      ctaButton: "Start 3-Step Valuation",
    },
  },
};
