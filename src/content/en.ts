import { Dictionary } from "@/lib/i18n/types";

export const dictionary: Dictionary = {
  languageLabel: "English",
  localeSwitcher: "Choose language",
  navigation: [
    { slug: "", label: "Home" },
    { slug: "solutions", label: "Solutions" },
    { slug: "software-development", label: "Software Development" },
    { slug: "cash-solutions", label: "Cash Solutions" },
    { slug: "import-substitution", label: "Import Substitution" },
    { slug: "clients", label: "Clients" },
    { slug: "partners", label: "Partners" },
    { slug: "about", label: "About" },
    { slug: "contact", label: "Contact" },
    { slug: "adm", label: "ADM Portal" }
  ],
  shared: {
    tagline: "Financial bridges. From the present to the future",
    contact: {
      heading: "Get in touch with us to discuss your challenges and learn how FinBridge can support your business",
      addressLabel: "Address",
      address: "Nestone, block-E, office-009, Tashkent, Uzbekistan",
      emailLabel: "Email",
      email: "mail@finbridge.uz",
      phoneLabel: "Phone",
      phones: ["+998 (97) 725 77-23", "+998 (97) 101 27-72"]
    },
    clients: [
      {
        name: "Hamkorbank",
        highlight:
          "Hamkorbank relies on FinBridge to enhance the reliability of its ATM and self-service network. Our collaboration focuses on improving operational efficiency and maintaining the highest security standards.",
        description:
          "Hamkorbank is one of Uzbekistan's largest private banks, recognised for innovative banking solutions and a focus on corporate and retail customers. The bank offers a broad range of financial services, including lending, deposits, and digital banking.",
        logo: "https://finbridge.uz/wp-content/uploads/2025/08/HamkorBank-01-1.png"
      },
      {
        name: "Davrbank",
        highlight:
          "FinBridge plays a key role in optimising Davrbank's digital banking systems and expanding customer access to self-service. Our solutions enable seamless, secure, real-time transactions.",
        description:
          "Davrbank is a fast-growing commercial bank in Uzbekistan that provides modern financial services for individuals and small businesses and is known for its client-centric approach and drive for new technologies.",
        logo: "https://finbridge.uz/wp-content/uploads/2025/08/DAVR_BANK-01.png"
      },
      {
        name: "Eurasian Bank",
        highlight:
          "Eurasian Bank partners with FinBridge to improve the performance of its self-service systems and elevate customer experience across banking products.",
        description:
          "Eurasian Bank is one of Kazakhstan's leading private banks, offering a wide portfolio of services for individuals and businesses and actively introducing digital innovation.",
        logo: "https://finbridge.uz/wp-content/uploads/2025/08/cdnlogo.com_eurasian-bank.svg"
      },
      {
        name: "IpotekaBank",
        highlight:
          "FinBridge helps IpotekaBank process transactions quickly and reliably for an extensive customer base, optimising mortgage services and digital channels.",
        description:
          "IpotekaBank is a state bank specialising in mortgage lending and the development of the housing sector, with deep experience in retail and corporate banking.",
        logo: "https://finbridge.uz/wp-content/uploads/2025/08/ipotekabank-01.png"
      }
    ]
  },
  home: {
    hero: {
      title: "Finbridge",
      highlight: "Financial bridges. From the present to the future",
      description:
        "Our mission is to deploy advanced and reliable solutions that automate and optimise banking operations, making them safer, more efficient, and more convenient for customers.",
      extended:
        "FinBridge delivers a comprehensive suite for banks covering automated deposit machines, ATMs, and administrative cash desks. Our products ensure high-speed, secure operations, seamless integration with core banking systems, and support for Uzcard, Humo, Visa, Mastercard, and Paynet.",
      primaryCta: { label: "Contact us", href: "contact" },
      secondaryCta: { label: "FinBridge solutions", href: "solutions" },
      downloadCta: { label: "Download presentation", href: "#download" }
    },
    pillars: [
      {
        title: "Automated Deposit Machines (ADM)",
        description:
          "We streamline the acceptance and processing of cash, boosting efficiency and security across deposit workflows.",
        href: "solutions#adm"
      },
      {
        title: "ATMs",
        description:
          "We provide innovative tools for ATM fleet management with a sharp focus on customer convenience and fraud protection.",
        href: "solutions#atm"
      },
      {
        title: "Administrative Cash Desks",
        description:
          "We introduce modern platforms that automate teller operations, increasing speed, accuracy, and auditability.",
        href: "solutions#cash-desks"
      }
    ],
    why: {
      title: "Why partner with FinBridge?",
      description:
        "FinBridge offers IT services centred on payment solutions that integrate effortlessly into heterogeneous ecosystems and remain stable under peak loads. Banks, payment systems, and self-service operators choose us for uncompromising reliability and efficiency.",
      closing:
        "We build modular payment architectures that scale with business demands. With FinBridge you create financial bridges that connect today's goals with tomorrow's growth."
    },
    flow: {
      title: "How FinBridge orchestrates the ecosystem",
      subtitle: "An end-to-end architecture that unifies bank infrastructure and external services",
      steps: [
        {
          title: "ATM and terminal integration",
          description:
            "GRG and Hyosung ADMs and ATMs connect through a secure FinBridge gateway with continuous monitoring of transactions and device health."
        },
        {
          title: "External payment networks",
          description:
            "Visa, Uzcard, Humo, and Paynet connect via the banking bus, enabling cash desks and ATMs to process external transactions through FinBridge."
        },
        {
          title: "Monitoring and data processing",
          description:
            "Real-time analytics provide visibility into transactions and device status, with data routed to the IABS database for rapid incident response."
        },
        {
          title: "Cash handling and reconciliation",
          description:
            "Branch cash desks rely on FinBridge for rapid cash processing and reconciliation across internal and external payment rails."
        }
      ]
    },
    trust: {
      title: "Join our clients",
      intro:
        "Organisations choose FinBridge for resilient products, high performance, and a willingness to tailor every delivery to specific business goals.",
      items: [
        {
          title: "Reliable platforms",
          description:
            "We engineer software that meets the strictest security and stability requirements."
        },
        {
          title: "High throughput",
          description:
            "Our systems deliver fast, consistent transaction processing at scale."
        },
        {
          title: "Tailored approach",
          description:
            "Each deployment is calibrated to the unique needs of the institution."
        },
        {
          title: "Expert team",
          description:
            "FinBridge specialists bring years of experience building mission-critical banking software."
        }
      ]
    },
    clients: {
      title: "Our clients",
      subtitle: "Institutions that trust FinBridge",
      cta: { label: "See case studies", href: "clients" }
    }
  },
  about: {
    hero: {
      title: "About FinBridge",
      intro:
        "FinBridge reimagines how financial markets and banking automation operate. Our engineering team unites expertise and innovation to deliver solutions that drive our clients' success."
    },
    focus: {
      paragraphs: [
        "With years of experience in technology and financial services, our specialists combine industry insight and modern practices to deliver outstanding outcomes.",
        "We rely on proven methodologies and advanced tools to solve complex automation challenges and equip clients with the resources they need to achieve their business objectives."
      ]
    },
    values: {
      title: "What defines us",
      items: [
        {
          title: "Professional expertise",
          description:
            "We apply deep domain knowledge and a strong track record to deliver high-quality products and services."
        },
        {
          title: "Proven strategies",
          description:
            "Our approaches are tested in the field, combining historic data, market trends, and cutting-edge technology."
        },
        {
          title: "Individual support",
          description:
            "We offer guidance tailored to each organisation so that technology investments translate into sustainable growth."
        }
      ]
    },
    mission: {
      title: "Our mission",
      paragraphs: [
        "We transform financial markets and banking automation by delivering solutions that enable clients to thrive and remain financially resilient.",
        "Transparency, integrity, and efficiency are embedded in every project, building lasting partnerships founded on trust.",
        "Our goal is to help clients navigate complex financial and technological landscapes with confidence and the right instruments."
      ]
    }
  },
  solutions: {
    hero: {
      title: "FinBridge solutions",
      description:
        "We combine software and expert services so banks can manage cash, self-service devices, and digital channels with confidence."
    },
    categories: [
      {
        title: "Automated Deposit Machines (ADM)",
        description:
          "Secure cash intake and processing with a monitored connection to core banking infrastructure.",
        href: "cash-solutions#adm"
      },
      {
        title: "ATMs",
        description:
          "End-to-end ATM fleet management with support for Uzcard, Humo, Visa, Mastercard, and Paynet.",
        href: "solutions#atm"
      },
      {
        title: "Administrative cash desks",
        description:
          "Automation that accelerates teller operations and brings full transparency to branch workflows.",
        href: "cash-solutions#cash-desks"
      },
      {
        title: "Cash solutions",
        description:
          "Cash Management.FB reduces waiting times, controls cash positions, and eases the workload for tellers.",
        href: "cash-solutions"
      },
      {
        title: "Software development",
        description:
          "We design and modernise scalable banking systems using modern technologies and agile delivery.",
        href: "software-development"
      },
      {
        title: "Import substitution",
        description:
          "FinBridge products replace foreign software while preserving security, compliance, and performance.",
        href: "import-substitution"
      }
    ]
  },
  software: {
    hero: {
      title: "Software development",
      tagline: "We solve complex challenges and deliver high-load applications.",
      description:
        "Our teams employ advanced technologies and methodologies to build dependable solutions for transaction processing, ATM management, and cashier automation."
    },
    strengths: [
      {
        title: "Technology-driven",
        description:
          "We adopt modern tools and practices to craft scalable, secure systems that evolve with the market."
      },
      {
        title: "Nationwide experience",
        description: "Hands-on delivery across complex projects for leading institutions in Uzbekistan."
      },
      {
        title: "Outcome focused",
        description:
          "We stay aligned with clients' business goals and collaborate at every step to ensure long-term growth."
      }
    ],
    services: {
      title: "Service scope",
      intro:
        "We cover the full software lifecycle for banks and financial organisations.",
      items: [
        "Architecture design and planning",
        "Prototype creation and functional testing",
        "Full-scale solution development",
        "Integration with existing infrastructure",
        "Data migration and synchronisation",
        "Post-launch support and maintenance"
      ]
    },
    technologies: {
      title: "Technologies we work with",
      items: [
        "Programming languages: C#, Java, PHP, JavaScript, Python",
        "Platforms: .NET, .NET Core, Linux, Windows",
        "Technologies: OpenAPI, WPF, MySQL, Oracle, ASP.NET, SQLite, PostgreSQL, Bootstrap"
      ]
    },
    modernization: {
      title: "Modernisation capabilities",
      items: [
        "Engineering resilient high-load systems",
        "Upgrading legacy applications to meet modern demands",
        "Developing high-performing web applications",
        "Building secure payment acceptance solutions",
        "Software for self-service devices",
        "Custom solutions tailored to unique requirements"
      ]
    },
    closing:
      "We modernise existing applications and assemble teams with the required expertise to address every customer task."
  },
  cash: {
    hero: {
      title: "Cash operations automation",
      description:
        "Cash Management.FB is an innovative cash management and monitoring platform built specifically for banks."
    },
    challenges: {
      title: "Service time analysis",
      paragraphs: [
        "Research shows that clients face long waiting times even for simple operations.",
        "A typical visit includes requesting a payment order, depositing cash through a teller, and returning to the operator."
      ],
      list: [
        "Average wait for a payment order: at least 15 minutes",
        "Additional time for depositing cash: another 15 minutes",
        "Returning to the operator and waiting again: about 10 minutes",
        "Total time for a basic operation: more than 40 minutes"
      ]
    },
    improvements: {
      title: "Efficiency gains",
      items: [
        "One-stop servicing so customers no longer move between desks",
        "Instant posting of funds with no delays",
        "Reduced teller workload thanks to automated validation",
        "Transparent, real-time control of cash flows"
      ]
    },
    features: {
      title: "Key capabilities",
      items: [
        "Multilingual user interface for inclusive servicing",
        "Electronic document workflows that cut paper usage",
        "Higher productivity for both clients and staff"
      ]
    },
    conclusion:
      "Shorter service times increase customer satisfaction and strengthen the bank's reputation while making everyday processes easier for teams."
  },
  import: {
    hero: {
      title: "FinBridge — your import substitution partner",
      description:
        "We craft domestic financial technologies that meet international standards for efficiency and security and fully replace foreign products."
    },
    reasons: {
      title: "Why FinBridge",
      items: [
        "Robust solutions for automated and self-service devices tailored to local requirements",
        "High security and quality standards that preserve competitiveness",
        "Flexible integration with existing systems without unnecessary costs"
      ]
    },
    offerings: [
      {
        title: "ATM and kiosk software",
        description:
          "FinBridge software keeps self-service devices running smoothly and replaces imported solutions without sacrificing functionality."
      },
      {
        title: "Payment systems and Open API",
        description:
          "We roll out platforms for payment acceptance and transaction management with full Open API support, ensuring agility and local compliance."
      },
      {
        title: "Support and maintenance",
        description:
          "We provide end-to-end support from onboarding and training to continuous improvement of deployed systems."
      }
    ],
    cases: {
      title: "Client stories",
      description:
        "We successfully replaced foreign components for Hamkorbank and Eurasian Bank, guaranteeing stability and high security."
    },
    support: {
      title: "Guidance at every step",
      description:
        "FinBridge accompanies clients throughout the transition, delivering training, system tuning, and a smooth migration journey."
    },
    cta: { label: "Contact", href: "contact" }
  },
  clientsPage: {
    hero: {
      title: "Clients who trust us",
      description:
        "Leading banks and financial institutions partner with FinBridge to improve operational efficiency and service reliability."
    },
    profiles: []
  },
  partners: {
    title: "Partners",
    description: "Financial bridges. From the present to the future"
  },
  contact: {
    hero: {
      title: "Contact us",
      description:
        "Get in touch with us to discuss your priorities and discover how FinBridge can assist your organisation."
    },
    details: {
      addressLabel: "Address",
      emailLabel: "Email",
      phoneLabel: "Phone"
    },
    formNote: "Enable JavaScript in your browser to use the contact form."
  },
  adm: {
    title: "ADM portal",
    description:
      "This section is dedicated to administrative deposit machines. We will redirect you to FinBridge's secure portal.",
    button: {
      label: "Go to ADM portal",
      href: "http://adm.finbridge.uz:8000/",
      external: true
    }
  },
  footer: {
    rights: "FinBridge.uz — Financial bridges. From the present to the future"
  }
};

dictionary.clientsPage.profiles = dictionary.shared.clients;

export default dictionary;
