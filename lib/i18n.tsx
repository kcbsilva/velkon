"use client";
import { createContext, useContext, useEffect, useSyncExternalStore, ReactNode } from "react";

export type Lang = "pt" | "en";

const translations = {
  pt: {
    nav: {
      home: "Início",
      internet: "Internet",
      infra: "Infraestrutura",
      contact: "Contato",
      cta: "Assinar",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      switchEnglish: "Mudar idioma para inglês",
      switchPortuguese: "Mudar idioma para português",
    },
    hero: {
      badge: "Oiapoque, Amapá",
      title: "Internet fibra em Oiapoque.",
      sub: "50 Mbps por R$ 150/mês. 100 Mbps por R$ 200/mês. Sem franquia.",
      ctaInternet: "Ver planos",
      ctaInfra: "Infraestrutura",
    },
    home: {
      proofs: ["Fibra FTTH", "Sem franquia", "Suporte 7 dias"],
      networkKicker: "Rede Velkon",
      networkStatus: "Fibra ativa",
      networkCaption: "Fibra até sua casa ou empresa, com operação local.",
      networkItems: ["FTTH", "GPON / XGS", "Sem franquia"],
      statsLabel: "Destaques da Velkon",
      stats: [
        { value: "13+", label: "anos de experiência em fibra" },
        { value: "FTTH", label: "fibra até o seu endereço" },
        { value: "7 dias", label: "suporte disponível" },
        { value: "2 planos", label: "sem limite de franquia" },
      ],
      plansEyebrow: "Planos de internet",
      plansTitle: "Escolha a velocidade. O resto é simples.",
      plansSub: "Fibra direta para sua casa ou empresa, preços claros e nenhuma franquia de dados.",
      planCta: "Quero este plano",
      planNote: "Consulte a disponibilidade no seu endereço. A cobertura é confirmada antes da contratação.",
      coverageEyebrow: "Cobertura local",
      coverageTitle: "Oiapoque, Amapá",
      coverageSub: "Atendimento residencial e empresarial em Oiapoque. Fale com a equipe para confirmar a cobertura no seu endereço.",
      coverageCta: "Consultar cobertura",
      infraEyebrow: "Para operadoras e ISPs",
      infraTitle: "Uma equipe de campo para a sua rede.",
      infraSub: "Projeto, implantação, certificação e manutenção FTTH para quem precisa ampliar a operação com experiência técnica.",
      infraCta: "Conhecer infraestrutura",
      trustEyebrow: "Experiência que aparece no trabalho",
      trustTitle: "Rede feita por quem entende de rede.",
      finalEyebrow: "Pronto para conectar?",
    },
    pillars: {
      title: "Internet em casa. Redes no campo.",
      internet: {
        title: "Internet",
        desc: "Fibra FTTH em Oiapoque para residências e empresas. Sem franquia, sem burocracia.",
      },
      infra: {
        title: "Infraestrutura",
        desc: "Subcontratação em redes FTTH: projeto, implantação, fusão, OTDR e manutenção.",
      },
    },
    why: {
      title: "Por que a Velkon?",
      items: [
        { title: "Oiapoque, Amapá", desc: "Internet residencial na cidade. Expandimos a cobertura com o tempo." },
        { title: "13+ anos de fibra", desc: "Equipe que projeta, implanta e opera. Experiência de campo, não de escritório." },
        { title: "Tecnologia FTTH", desc: "Infraestrutura ativa com OLT GPON/XGS-PON de última geração." },
        { title: "Atendimento direto", desc: "Sem call center. Fale diretamente com quem resolve." },
      ],
    },
    cta: {
      title: "Assine em Oiapoque.",
      sub: "Dois planos de fibra, sem franquia. Implantação de rede continua no mesmo time.",
      btn: "Quero assinar",
    },
    internet: {
      hero: "Internet fibra em Oiapoque",
      sub: "50 e 100 Mbps até a sua casa ou empresa. Sem limites de franquia.",
      plans: "Nossos Planos",
      planList: [
        { name: "Velkon 50", speed: "50 Mbps", price: "R$ 150/mês", tag: "Residencial", featured: false, features: ["Fibra óptica FTTH", "Sem franquia", "Suporte 7 dias"] },
        { name: "Velkon 100", speed: "100 Mbps", price: "R$ 200/mês", tag: "Popular", featured: true, features: ["Fibra óptica FTTH", "Sem franquia", "Suporte 7 dias"] },
      ],
      coverage: "Área de Cobertura",
      coverageCity: "Oiapoque",
      coverageSub: "Por enquanto atendemos Oiapoque, Amapá. Fale conosco para assinar.",
      ctaBtn: "Assinar em Oiapoque",
    },
    infra: {
      hero: "Infraestrutura de Redes",
      sub: "Subcontratação especializada para operadoras, provedores regionais e municípios.",
      services: "Nossos Serviços",
      serviceList: [
        { title: "Projeto de Rede FTTH", desc: "Dimensionamento de splitters, topologia PON, cálculo de potência óptica e documentação técnica completa." },
        { title: "Implantação Aérea e Subterrânea", desc: "Passagem de cabos em postes, microductos, caixas de emenda óptica (CEO) e distribuição (CTO)." },
        { title: "Fusão Óptica", desc: "Emenda por fusão com equipamentos de precisão e relatórios de perda por ponto de fusão." },
        { title: "OTDR e Certificação", desc: "Testes de reflectometria, medição de atenuação e emissão de laudos técnicos certificados." },
        { title: "Ativação OLT/ONU", desc: "Provisionamento de ONUs em plataformas VSOL, Nokia, Huawei e outros fabricantes." },
        { title: "Manutenção Preventiva", desc: "Inspeção periódica de rede, limpeza de conectores e monitoramento de performance." },
      ],
      clients: "Para quem trabalhamos",
      clientList: ["Operadoras", "Provedores regionais (ISPs)", "Municípios e concessões públicas", "Construtoras e incorporadoras"],
      ctaTitle: "Solicite um orçamento",
      ctaBtn: "Entrar em Contato",
    },
    contact: {
      hero: "Fale com a Velkon",
      sub: "Para planos de internet, orçamentos de infraestrutura ou parcerias comerciais.",
      form: {
        name: "Nome completo",
        email: "E-mail",
        phone: "Telefone",
        phonePh: "(96) 00000-0000",
        type: "Tipo de solicitação",
        typeOpts: ["Internet residencial", "Internet empresarial", "Infraestrutura / subcontratação", "Parceria comercial", "Outro"],
        message: "Mensagem",
        messagePh: "Descreva sua necessidade...",
        btn: "Enviar Mensagem",
        sending: "Enviando…",
        sent: "Mensagem enviada para info@velkon.net. Retornaremos em breve.",
        activate: "Quase lá: abra o e-mail em info@velkon.net, clique em Activate Form e envie de novo. Só precisa fazer isso uma vez.",
        error: "Não foi possível enviar. Tente de novo ou escreva para info@velkon.net.",
        privacy: "Usamos seus dados só para responder este contato. Não vendemos nem compartilhamos com terceiros.",
      },
    },
    footer: {
      tagline: "Infraestrutura · Conectividade",
    },
  },
  en: {
    nav: {
      home: "Home",
      internet: "Internet",
      infra: "Infrastructure",
      contact: "Contact",
      cta: "Sign up",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchEnglish: "Switch language to English",
      switchPortuguese: "Switch language to Portuguese",
    },
    hero: {
      badge: "Oiapoque, Amapá",
      title: "Fiber internet in Oiapoque.",
      sub: "50 Mbps for R$ 150/month. 100 Mbps for R$ 200/month. No data cap.",
      ctaInternet: "See plans",
      ctaInfra: "Infrastructure",
    },
    home: {
      proofs: ["FTTH fiber", "No data cap", "7-day support"],
      networkKicker: "Velkon network",
      networkStatus: "Fiber active",
      networkCaption: "Fiber to your home or business, operated locally.",
      networkItems: ["FTTH", "GPON / XGS", "No data cap"],
      statsLabel: "Velkon highlights",
      stats: [
        { value: "13+", label: "years of fiber experience" },
        { value: "FTTH", label: "fiber to your address" },
        { value: "7 days", label: "support available" },
        { value: "2 plans", label: "with no data cap" },
      ],
      plansEyebrow: "Internet plans",
      plansTitle: "Choose your speed. The rest is simple.",
      plansSub: "Direct fiber to your home or business, clear pricing and no data caps.",
      planCta: "Choose this plan",
      planNote: "Ask about availability at your address. Coverage is confirmed before sign-up.",
      coverageEyebrow: "Local coverage",
      coverageTitle: "Oiapoque, Amapá",
      coverageSub: "Residential and business service in Oiapoque. Talk to the team to confirm coverage at your address.",
      coverageCta: "Check coverage",
      infraEyebrow: "For operators and ISPs",
      infraTitle: "A field crew for your network.",
      infraSub: "FTTH design, deployment, certification and maintenance for teams expanding their operations with technical expertise.",
      infraCta: "Explore infrastructure",
      trustEyebrow: "Experience you can see in the work",
      trustTitle: "Networks built by people who know networks.",
      finalEyebrow: "Ready to connect?",
    },
    pillars: {
      title: "Internet at home. Networks in the field.",
      internet: {
        title: "Internet",
        desc: "FTTH fiber in Oiapoque for homes and businesses. No data caps, no hassle.",
      },
      infra: {
        title: "Infrastructure",
        desc: "FTTH subcontracting: design, deployment, splicing, OTDR and maintenance.",
      },
    },
    why: {
      title: "Why Velkon?",
      items: [
        { title: "Oiapoque, Amapá", desc: "Residential internet in town. Coverage expands over time." },
        { title: "13+ years in fiber", desc: "A crew that designs, deploys, and operates. Field experience, not an office script." },
        { title: "FTTH technology", desc: "Active infrastructure with current-generation GPON/XGS-PON OLT platforms." },
        { title: "Direct support", desc: "No call center. Talk directly to whoever solves it." },
      ],
    },
    cta: {
      title: "Sign up in Oiapoque.",
      sub: "Two fiber plans, no data cap. Network deployment stays with the same team.",
      btn: "I want to sign up",
    },
    internet: {
      hero: "Fiber internet in Oiapoque",
      sub: "50 and 100 Mbps to your home or business. No data caps.",
      plans: "Our Plans",
      planList: [
        { name: "Velkon 50", speed: "50 Mbps", price: "R$ 150/mo", tag: "Residential", featured: false, features: ["FTTH fiber optic", "No data cap", "7-day support"] },
        { name: "Velkon 100", speed: "100 Mbps", price: "R$ 200/mo", tag: "Popular", featured: true, features: ["FTTH fiber optic", "No data cap", "7-day support"] },
      ],
      coverage: "Coverage Area",
      coverageCity: "Oiapoque",
      coverageSub: "We currently serve Oiapoque, Amapá. Get in touch to sign up.",
      ctaBtn: "Sign up in Oiapoque",
    },
    infra: {
      hero: "Network Infrastructure",
      sub: "Specialized subcontracting for operators, regional ISPs and municipalities.",
      services: "Our Services",
      serviceList: [
        { title: "FTTH Network Design", desc: "Splitter sizing, PON topology, optical power calculation and complete technical documentation." },
        { title: "Aerial & Underground Deployment", desc: "Cable routing on poles, microducts, fiber splice closures (FOSC) and distribution boxes (FDH)." },
        { title: "Fiber Splicing", desc: "Fusion splicing with precision equipment and per-splice loss reports." },
        { title: "OTDR & Certification", desc: "Reflectometry testing, attenuation measurement and certified technical reports." },
        { title: "OLT/ONU Activation", desc: "ONU provisioning on VSOL, Nokia, Huawei and other vendor platforms." },
        { title: "Preventive Maintenance", desc: "Periodic network inspection, connector cleaning and performance monitoring." },
      ],
      clients: "Who we work with",
      clientList: ["Operators", "Regional ISPs", "Municipalities and public concessions", "Construction and real estate developers"],
      ctaTitle: "Request a quote",
      ctaBtn: "Contact Us",
    },
    contact: {
      hero: "Talk to Velkon",
      sub: "For internet plans, infrastructure quotes or business partnerships.",
      form: {
        name: "Full name",
        email: "Email",
        phone: "Phone",
        phonePh: "(96) 00000-0000",
        type: "Request type",
        typeOpts: ["Residential internet", "Business internet", "Infrastructure / subcontracting", "Business partnership", "Other"],
        message: "Message",
        messagePh: "Describe your need...",
        btn: "Send Message",
        sending: "Sending…",
        sent: "Message sent to info@velkon.net. We'll get back to you shortly.",
        activate: "Almost there: open the email at info@velkon.net, click Activate Form, then send again. You only need to do this once.",
        error: "Could not send. Try again or email info@velkon.net.",
        privacy: "We use your details only to answer this message. We do not sell or share them.",
      },
    },
    footer: {
      tagline: "Infrastructure · Connectivity",
    },
  },
};

type Translations = typeof translations.pt;
const LangContext = createContext<{ lang: Lang; t: Translations; setLang: (l: Lang) => void }>({
  lang: "pt",
  t: translations.pt,
  setLang: () => {},
});

const LANGUAGE_STORAGE_KEY = "velkon-lang:v1";
const LEGACY_LANGUAGE_STORAGE_KEY = "velkon-lang";
let inMemoryLanguage: Lang | null = null;
const languageListeners = new Set<() => void>();

function getStoredLanguage(): Lang {
  if (inMemoryLanguage) return inMemoryLanguage;

  try {
    const saved =
      window.localStorage.getItem(LANGUAGE_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_LANGUAGE_STORAGE_KEY);
    return saved === "en" || saved === "pt" ? saved : "pt";
  } catch {
    return "pt";
  }
}

function subscribeToLanguageChange(callback: () => void) {
  const handleStorageChange = (event: StorageEvent) => {
    if (
      event.key !== LANGUAGE_STORAGE_KEY &&
      event.key !== LEGACY_LANGUAGE_STORAGE_KEY
    ) {
      return;
    }
    inMemoryLanguage = null;
    callback();
  };

  languageListeners.add(callback);
  window.addEventListener("storage", handleStorageChange);

  return () => {
    languageListeners.delete(callback);
    window.removeEventListener("storage", handleStorageChange);
  };
}

function setStoredLanguage(lang: Lang) {
  inMemoryLanguage = lang;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Language switching still works for the current page when storage is unavailable.
  }
  languageListeners.forEach((listener) => listener());
}

function getServerLanguage(): Lang {
  return "pt";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeToLanguageChange,
    getStoredLanguage,
    getServerLanguage,
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, t: translations[lang], setLang: setStoredLanguage }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
