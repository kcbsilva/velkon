"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "pt" | "en";

const translations = {
  pt: {
    nav: {
      home: "Início",
      internet: "Internet",
      infra: "Infraestrutura",
      contact: "Contato",
    },
    hero: {
      badge: "Conectividade & Infraestrutura",
      title: "Rede que você pode confiar.",
      sub: "Internet fibra em Oiapoque, Amapá. Projetamos, implantamos e operamos redes FTTH — da casa à infraestrutura.",
      ctaInternet: "Planos de Internet",
      ctaInfra: "Infraestrutura",
    },
    pillars: {
      title: "Duas frentes. Uma empresa.",
      internet: {
        title: "Internet",
        desc: "Conexões FTTH de alta velocidade para residências e empresas. Sem franquia, sem burocracia.",
      },
      infra: {
        title: "Infraestrutura",
        desc: "Subcontratação especializada em redes FTTH: projeto, implantação, fusão, OTDR e manutenção.",
      },
    },
    why: {
      title: "Por que a Velkon?",
      items: [
        { title: "13+ anos de experiência", desc: "Operações de fibra óptica em múltiplos estados e mercados internacionais." },
        { title: "Tecnologia FTTH", desc: "Infraestrutura ativa com OLT GPON/XGS-PON de última geração." },
        { title: "Oiapoque, Amapá", desc: "Internet residencial em Oiapoque. Expandimos a cobertura com o tempo." },
        { title: "Atendimento direto", desc: "Sem call center. Fale diretamente com quem resolve." },
      ],
    },
    cta: {
      title: "Pronto para conectar?",
      sub: "Seja para contratar internet ou terceirizar uma implantação de rede — estamos prontos.",
      btn: "Fale Conosco",
    },
    internet: {
      hero: "Internet de Alta Velocidade",
      sub: "Fibra óptica direta até sua casa ou empresa. Sem limites de franquia.",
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
        phone: "Telefone / WhatsApp",
        type: "Tipo de solicitação",
        typeOpts: ["Internet residencial", "Internet empresarial", "Infraestrutura / subcontratação", "Parceria comercial", "Outro"],
        message: "Mensagem",
        messagePh: "Descreva sua necessidade...",
        btn: "Enviar Mensagem",
        sending: "Enviando…",
        sent: "Mensagem enviada para info@velkon.net. Retornaremos em breve.",
        error: "Não foi possível enviar. Tente de novo ou escreva para info@velkon.net.",
      },
    },
    footer: {
      tagline: "Infraestrutura · Conectividade",
      rights: "Todos os direitos reservados.",
    },
  },
  en: {
    nav: {
      home: "Home",
      internet: "Internet",
      infra: "Infrastructure",
      contact: "Contact",
    },
    hero: {
      badge: "Connectivity & Infrastructure",
      title: "Network you can trust.",
      sub: "Fiber internet in Oiapoque, Amapá. We design, deploy, and operate FTTH networks — from the home to the infrastructure.",
      ctaInternet: "Internet Plans",
      ctaInfra: "Infrastructure",
    },
    pillars: {
      title: "Two divisions. One company.",
      internet: {
        title: "Internet",
        desc: "High-speed FTTH connections for homes and businesses. No data caps, no hassle.",
      },
      infra: {
        title: "Infrastructure",
        desc: "Specialized FTTH network subcontracting: design, deployment, splicing, OTDR and maintenance.",
      },
    },
    why: {
      title: "Why Velkon?",
      items: [
        { title: "13+ years of experience", desc: "Fiber optic operations across multiple states and international markets." },
        { title: "FTTH Technology", desc: "Active infrastructure with state-of-the-art GPON/XGS-PON OLT platforms." },
        { title: "Oiapoque, Amapá", desc: "Residential internet in Oiapoque. Coverage expands over time." },
        { title: "Direct support", desc: "No call center. Talk directly to whoever solves your problem." },
      ],
    },
    cta: {
      title: "Ready to connect?",
      sub: "Whether you need internet service or want to outsource a network deployment — we're ready.",
      btn: "Get in Touch",
    },
    internet: {
      hero: "High-Speed Internet",
      sub: "Fiber optic directly to your home or business. No data caps.",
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
        phone: "Phone / WhatsApp",
        type: "Request type",
        typeOpts: ["Residential internet", "Business internet", "Infrastructure / subcontracting", "Business partnership", "Other"],
        message: "Message",
        messagePh: "Describe your need...",
        btn: "Send Message",
        sending: "Sending…",
        sent: "Message sent to info@velkon.net. We'll get back to you shortly.",
        error: "Could not send. Try again or email info@velkon.net.",
      },
    },
    footer: {
      tagline: "Infrastructure · Connectivity",
      rights: "All rights reserved.",
    },
  },
};

type Translations = typeof translations.pt;
const LangContext = createContext<{ lang: Lang; t: Translations; setLang: (l: Lang) => void }>({
  lang: "pt",
  t: translations.pt,
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  return (
    <LangContext.Provider value={{ lang, t: translations[lang], setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
