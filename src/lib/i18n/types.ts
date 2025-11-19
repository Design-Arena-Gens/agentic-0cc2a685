export interface NavItem {
  slug: string;
  label: string;
  external?: boolean;
}

export interface Link {
  label: string;
  href: string;
  external?: boolean;
}

export interface HighlightCard {
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface ClientProfile {
  name: string;
  description: string;
  highlight: string;
  logo: string;
}

export interface Dictionary {
  languageLabel: string;
  localeSwitcher: string;
  navigation: NavItem[];
  shared: {
    tagline: string;
    contact: {
      heading: string;
      addressLabel: string;
      address: string;
      emailLabel: string;
      email: string;
      phoneLabel: string;
      phones: string[];
    };
    clients: ClientProfile[];
  };
  home: {
    hero: {
      title: string;
      highlight: string;
      description: string;
      extended: string;
      primaryCta: Link;
      secondaryCta: Link;
      downloadCta: Link;
    };
    pillars: HighlightCard[];
    why: {
      title: string;
      description: string;
      closing: string;
    };
    flow: {
      title: string;
      subtitle: string;
      steps: Step[];
    };
    trust: {
      title: string;
      intro: string;
      items: Step[];
    };
    clients: {
      title: string;
      subtitle: string;
      cta: Link;
    };
  };
  about: {
    hero: {
      title: string;
      intro: string;
    };
    focus: {
      paragraphs: string[];
    };
    values: {
      title: string;
      items: HighlightCard[];
    };
    mission: {
      title: string;
      paragraphs: string[];
    };
  };
  solutions: {
    hero: {
      title: string;
      description: string;
    };
    categories: HighlightCard[];
  };
  software: {
    hero: {
      title: string;
      tagline: string;
      description: string;
    };
    strengths: HighlightCard[];
    services: {
      title: string;
      intro: string;
      items: string[];
    };
    technologies: {
      title: string;
      items: string[];
    };
    modernization: {
      title: string;
      items: string[];
    };
    closing: string;
  };
  cash: {
    hero: {
      title: string;
      description: string;
    };
    challenges: {
      title: string;
      paragraphs: string[];
      list: string[];
    };
    improvements: {
      title: string;
      items: string[];
    };
    features: {
      title: string;
      items: string[];
    };
    conclusion: string;
  };
  import: {
    hero: {
      title: string;
      description: string;
    };
    reasons: {
      title: string;
      items: string[];
    };
    offerings: HighlightCard[];
    cases: {
      title: string;
      description: string;
    };
    support: {
      title: string;
      description: string;
    };
    cta: Link;
  };
  clientsPage: {
    hero: {
      title: string;
      description: string;
    };
    profiles: ClientProfile[];
  };
  partners: {
    title: string;
    description: string;
  };
  contact: {
    hero: {
      title: string;
      description: string;
    };
    details: {
      addressLabel: string;
      emailLabel: string;
      phoneLabel: string;
    };
    formNote: string;
  };
  adm: {
    title: string;
    description: string;
    button: Link;
  };
  footer: {
    rights: string;
  };
}
