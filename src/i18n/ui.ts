import type { Lang } from "../data/site";

export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  pt: "Português",
};

const en = {
  meta: {
    title: "Infinico Software — Software that feels instant",
    description:
      "Infinico designs, builds and runs fast, reliable software for ambitious companies: websites, platforms, products and business systems. Montevideo, Uruguay.",
  },
  nav: {
    work: "Work",
    services: "Services",
    products: "Products",
    process: "Process",
    contact: "Contact",
    cta: "Let's talk",
    menu: "Menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Software studio · Montevideo",
    title1: "Software that",
    title2: "feels instant.",
    sub: "We design, build and run the systems serious companies depend on. Websites, platforms, products and internal tools — engineered for speed, built to last.",
    cta1: "Start a project",
    cta2: "See our work",
    loaded: "This page loaded in",
  },
  clients: { label: "Trusted by" },
  speed: {
    eyebrow: "Performance",
    title: "Speed is not a feature. It's the first impression.",
    sub: "Your customers feel speed before they read a single word. We measure every millisecond — then we test under load, so it holds on the busiest day of the year.",
    stats: [
      { value: "727", unit: "req/s", label: "sustained in production load tests, with zero server errors" },
      { value: "7", unit: "min", label: "from a price change in the catalog to the live website, automatically" },
      { value: "280+", unit: "", label: "people using our system at the same time, live, at a brand event — without a single failure" },
    ],
  },
  services: {
    eyebrow: "What we do",
    title: "One team, from the first idea to production.",
    items: [
      {
        title: "Websites & platforms",
        text: "Corporate sites, marketplaces and online stores that load instantly and convert. Your team edits the content; nobody waits for a developer.",
      },
      {
        title: "Products & SaaS",
        text: "From idea to paying customers. We launch and run products of our own, so we think like owners — not like a vendor.",
      },
      {
        title: "Business systems",
        text: "CRMs, catalogs, quoting engines, back offices. Software shaped around how your company actually works, not the other way around.",
      },
      {
        title: "Integrations & automation",
        text: "Banks, payments, CRMs, ad platforms, GPS fleets. We connect the pieces so data flows on its own and nobody copies spreadsheets again.",
      },
    ],
  },
  work: {
    eyebrow: "Selected work",
    title: "Real systems. In production. Used every day.",
    visit: "Visit site",
    more: "More projects",
  },
  products: {
    eyebrow: "Our products",
    title: "We don't only build for others. We build our own.",
    sub: "Products designed, launched and operated by Infinico.",
  },
  process: {
    eyebrow: "How we work",
    title: "Clear from day one.",
    steps: [
      { title: "Diagnose", text: "We learn your business before writing a line of code. You get a written diagnosis, scope and plan." },
      { title: "Design", text: "Interfaces that feel obvious. Architecture that holds under real load." },
      { title: "Build", text: "Short cycles and working software every week. No black boxes, no surprises." },
      { title: "Run & evolve", text: "We monitor, back up and keep improving. Your system gets better after launch, not older." },
    ],
  },
  team: {
    eyebrow: "The team",
    title: "Founders who still write the code.",
    sub: "You talk directly to the people who design and build your system. No account managers in between.",
  },
  contact: {
    eyebrow: "Contact",
    title1: "Have something",
    title2: "ambitious in mind?",
    sub: "Tell us what you need. Martin answers personally.",
    email: "Write an email",
    whatsapp: "WhatsApp",
  },
  footer: {
    tagline: "Infinite quality, no limits.",
    rights: "All rights reserved.",
  },
};

export type Dict = typeof en;

const es: Dict = {
  meta: {
    title: "Infinico Software — Software que se siente instantáneo",
    description:
      "Infinico diseña, construye y opera software rápido y confiable para empresas ambiciosas: sitios, plataformas, productos y sistemas de gestión. Montevideo, Uruguay.",
  },
  nav: {
    work: "Proyectos",
    services: "Servicios",
    products: "Productos",
    process: "Proceso",
    contact: "Contacto",
    cta: "Hablemos",
    menu: "Menú",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Estudio de software · Montevideo",
    title1: "Software que",
    title2: "se siente instantáneo.",
    sub: "Diseñamos, construimos y operamos los sistemas de los que dependen las empresas serias. Sitios, plataformas, productos y herramientas internas — hechos para ser rápidos, construidos para durar.",
    cta1: "Empezar un proyecto",
    cta2: "Ver proyectos",
    loaded: "Esta página cargó en",
  },
  clients: { label: "Confían en nosotros" },
  speed: {
    eyebrow: "Performance",
    title: "La velocidad no es un detalle. Es la primera impresión.",
    sub: "Tus clientes sienten la velocidad antes de leer una palabra. Medimos cada milisegundo y probamos bajo carga, para que aguante el día de más movimiento del año.",
    stats: [
      { value: "727", unit: "req/s", label: "sostenidos en pruebas de carga en producción, sin un solo error" },
      { value: "7", unit: "min", label: "desde un cambio de precio en el catálogo hasta el sitio publicado, automático" },
      { value: "280+", unit: "", label: "personas usando nuestro sistema al mismo tiempo, en vivo, en un evento de marca — sin una sola falla" },
    ],
  },
  services: {
    eyebrow: "Qué hacemos",
    title: "Un solo equipo, de la idea a producción.",
    items: [
      {
        title: "Sitios y plataformas",
        text: "Sitios corporativos, marketplaces y tiendas online que cargan al instante y convierten. Tu equipo edita el contenido; nadie espera a un programador.",
      },
      {
        title: "Productos y SaaS",
        text: "De la idea a clientes que pagan. Lanzamos y operamos productos propios, así que pensamos como dueños, no como proveedores.",
      },
      {
        title: "Sistemas de gestión",
        text: "CRMs, catálogos, cotizadores, back offices. Software hecho a la medida de cómo trabaja tu empresa, no al revés.",
      },
      {
        title: "Integraciones y automatización",
        text: "Bancos, pagos, CRMs, plataformas de anuncios, flotas con GPS. Conectamos todo para que los datos fluyan solos y nadie vuelva a copiar planillas.",
      },
    ],
  },
  work: {
    eyebrow: "Proyectos",
    title: "Sistemas reales. En producción. Usados todos los días.",
    visit: "Ver sitio",
    more: "Más proyectos",
  },
  products: {
    eyebrow: "Productos propios",
    title: "No solo construimos para otros. También creamos los nuestros.",
    sub: "Productos diseñados, lanzados y operados por Infinico.",
  },
  process: {
    eyebrow: "Cómo trabajamos",
    title: "Claro desde el primer día.",
    steps: [
      { title: "Diagnóstico", text: "Entendemos tu negocio antes de escribir una línea de código. Recibís un diagnóstico, alcance y plan por escrito." },
      { title: "Diseño", text: "Interfaces que se sienten obvias. Arquitectura que aguanta carga real." },
      { title: "Construcción", text: "Ciclos cortos y software funcionando cada semana. Sin cajas negras ni sorpresas." },
      { title: "Operación y evolución", text: "Monitoreamos, respaldamos y seguimos mejorando. Tu sistema mejora después del lanzamiento, no envejece." },
    ],
  },
  team: {
    eyebrow: "El equipo",
    title: "Fundadores que siguen escribiendo el código.",
    sub: "Hablás directo con quienes diseñan y construyen tu sistema. Sin intermediarios.",
  },
  contact: {
    eyebrow: "Contacto",
    title1: "¿Tenés algo",
    title2: "ambicioso en mente?",
    sub: "Contanos qué necesitás. Martin responde personalmente.",
    email: "Escribir un mail",
    whatsapp: "WhatsApp",
  },
  footer: {
    tagline: "Calidad infinita, sin límites.",
    rights: "Todos los derechos reservados.",
  },
};

const de: Dict = {
  meta: {
    title: "Infinico Software — Software, die sich sofort anfühlt",
    description:
      "Infinico entwirft, entwickelt und betreibt schnelle, zuverlässige Software für ambitionierte Unternehmen: Websites, Plattformen, Produkte und Geschäftssysteme. Montevideo, Uruguay.",
  },
  nav: {
    work: "Projekte",
    services: "Leistungen",
    products: "Produkte",
    process: "Ablauf",
    contact: "Kontakt",
    cta: "Kontakt aufnehmen",
    menu: "Menü",
    language: "Sprache",
  },
  hero: {
    eyebrow: "Software-Studio · Montevideo",
    title1: "Software, die",
    title2: "sich sofort anfühlt.",
    sub: "Wir entwerfen, entwickeln und betreiben die Systeme, auf die sich anspruchsvolle Unternehmen verlassen. Websites, Plattformen, Produkte und interne Tools — auf Geschwindigkeit ausgelegt, für Jahre gebaut.",
    cta1: "Projekt starten",
    cta2: "Projekte ansehen",
    loaded: "Diese Seite lud in",
  },
  clients: { label: "Vertrauen uns" },
  speed: {
    eyebrow: "Performance",
    title: "Geschwindigkeit ist kein Detail. Sie ist der erste Eindruck.",
    sub: "Ihre Kunden spüren Geschwindigkeit, bevor sie ein Wort lesen. Wir messen jede Millisekunde und testen unter Last — damit alles auch am stärksten Tag des Jahres hält.",
    stats: [
      { value: "727", unit: "req/s", label: "in Produktions-Lasttests gehalten, ohne einen einzigen Serverfehler" },
      { value: "7", unit: "Min.", label: "von einer Preisänderung im Katalog bis zur Live-Website, automatisch" },
      { value: "280+", unit: "", label: "Menschen nutzten unser System gleichzeitig, live bei einem Markenevent — ohne einen einzigen Ausfall" },
    ],
  },
  services: {
    eyebrow: "Leistungen",
    title: "Ein Team, von der ersten Idee bis zum Livebetrieb.",
    items: [
      {
        title: "Websites & Plattformen",
        text: "Unternehmensseiten, Marktplätze und Online-Shops, die sofort laden und konvertieren. Ihr Team pflegt die Inhalte selbst.",
      },
      {
        title: "Produkte & SaaS",
        text: "Von der Idee bis zu zahlenden Kunden. Wir betreiben eigene Produkte und denken deshalb wie Eigentümer, nicht wie Dienstleister.",
      },
      {
        title: "Geschäftssysteme",
        text: "CRMs, Kataloge, Kalkulationstools, Backoffice. Software, die sich an Ihre Abläufe anpasst — nicht umgekehrt.",
      },
      {
        title: "Integrationen & Automatisierung",
        text: "Banken, Zahlungen, CRMs, Werbeplattformen, GPS-Flotten. Wir verbinden alles, damit Daten von selbst fließen.",
      },
    ],
  },
  work: {
    eyebrow: "Ausgewählte Projekte",
    title: "Echte Systeme. Im Einsatz. Jeden Tag.",
    visit: "Website ansehen",
    more: "Weitere Projekte",
  },
  products: {
    eyebrow: "Eigene Produkte",
    title: "Wir bauen nicht nur für andere. Wir bauen auch unsere eigenen.",
    sub: "Produkte, die Infinico entwickelt, eingeführt und betreibt.",
  },
  process: {
    eyebrow: "Arbeitsweise",
    title: "Klar vom ersten Tag an.",
    steps: [
      { title: "Analyse", text: "Wir verstehen Ihr Geschäft, bevor wir eine Zeile Code schreiben. Sie erhalten Analyse, Umfang und Plan schriftlich." },
      { title: "Design", text: "Oberflächen, die selbstverständlich wirken. Architektur, die echter Last standhält." },
      { title: "Entwicklung", text: "Kurze Zyklen, jede Woche lauffähige Software. Keine Blackbox, keine Überraschungen." },
      { title: "Betrieb & Weiterentwicklung", text: "Wir überwachen, sichern und verbessern laufend. Ihr System wird nach dem Launch besser, nicht älter." },
    ],
  },
  team: {
    eyebrow: "Das Team",
    title: "Gründer, die selbst noch programmieren.",
    sub: "Sie sprechen direkt mit den Menschen, die Ihr System entwerfen und bauen. Ohne Zwischenstellen.",
  },
  contact: {
    eyebrow: "Kontakt",
    title1: "Haben Sie etwas",
    title2: "Großes vor?",
    sub: "Erzählen Sie uns, was Sie brauchen. Martin antwortet persönlich.",
    email: "E-Mail schreiben",
    whatsapp: "WhatsApp",
  },
  footer: {
    tagline: "Unendliche Qualität, ohne Grenzen.",
    rights: "Alle Rechte vorbehalten.",
  },
};

const pt: Dict = {
  meta: {
    title: "Infinico Software — Software que parece instantâneo",
    description:
      "A Infinico projeta, desenvolve e opera software rápido e confiável para empresas ambiciosas: sites, plataformas, produtos e sistemas de gestão. Montevidéu, Uruguai.",
  },
  nav: {
    work: "Projetos",
    services: "Serviços",
    products: "Produtos",
    process: "Processo",
    contact: "Contato",
    cta: "Vamos conversar",
    menu: "Menu",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Estúdio de software · Montevidéu",
    title1: "Software que",
    title2: "parece instantâneo.",
    sub: "Projetamos, desenvolvemos e operamos os sistemas dos quais empresas sérias dependem. Sites, plataformas, produtos e ferramentas internas — feitos para ser rápidos, construídos para durar.",
    cta1: "Começar um projeto",
    cta2: "Ver projetos",
    loaded: "Esta página carregou em",
  },
  clients: { label: "Confiam em nós" },
  speed: {
    eyebrow: "Performance",
    title: "Velocidade não é detalhe. É a primeira impressão.",
    sub: "Seus clientes sentem a velocidade antes de ler uma palavra. Medimos cada milissegundo e testamos sob carga, para aguentar o dia mais movimentado do ano.",
    stats: [
      { value: "727", unit: "req/s", label: "sustentadas em testes de carga em produção, sem nenhum erro" },
      { value: "7", unit: "min", label: "de uma mudança de preço no catálogo até o site publicado, automaticamente" },
      { value: "280+", unit: "", label: "pessoas usando nosso sistema ao mesmo tempo, ao vivo, em um evento de marca — sem nenhuma falha" },
    ],
  },
  services: {
    eyebrow: "O que fazemos",
    title: "Uma só equipe, da ideia à produção.",
    items: [
      {
        title: "Sites e plataformas",
        text: "Sites corporativos, marketplaces e lojas online que carregam na hora e convertem. Sua equipe edita o conteúdo sem depender de programador.",
      },
      {
        title: "Produtos e SaaS",
        text: "Da ideia a clientes pagantes. Lançamos e operamos produtos próprios, então pensamos como donos, não como fornecedores.",
      },
      {
        title: "Sistemas de gestão",
        text: "CRMs, catálogos, cotadores, back offices. Software moldado ao jeito que sua empresa realmente trabalha.",
      },
      {
        title: "Integrações e automação",
        text: "Bancos, pagamentos, CRMs, plataformas de anúncios, frotas com GPS. Conectamos tudo para que os dados fluam sozinhos.",
      },
    ],
  },
  work: {
    eyebrow: "Projetos",
    title: "Sistemas reais. Em produção. Usados todos os dias.",
    visit: "Ver site",
    more: "Mais projetos",
  },
  products: {
    eyebrow: "Produtos próprios",
    title: "Não construímos só para outros. Também criamos os nossos.",
    sub: "Produtos projetados, lançados e operados pela Infinico.",
  },
  process: {
    eyebrow: "Como trabalhamos",
    title: "Claro desde o primeiro dia.",
    steps: [
      { title: "Diagnóstico", text: "Entendemos seu negócio antes de escrever uma linha de código. Você recebe diagnóstico, escopo e plano por escrito." },
      { title: "Design", text: "Interfaces que parecem óbvias. Arquitetura que aguenta carga real." },
      { title: "Desenvolvimento", text: "Ciclos curtos e software funcionando toda semana. Sem caixas-pretas, sem surpresas." },
      { title: "Operação e evolução", text: "Monitoramos, fazemos backup e seguimos melhorando. Seu sistema melhora depois do lançamento, não envelhece." },
    ],
  },
  team: {
    eyebrow: "A equipe",
    title: "Fundadores que ainda escrevem o código.",
    sub: "Você fala direto com quem projeta e constrói seu sistema. Sem intermediários.",
  },
  contact: {
    eyebrow: "Contato",
    title1: "Tem algo",
    title2: "ambicioso em mente?",
    sub: "Conte o que você precisa. Martin responde pessoalmente.",
    email: "Enviar um e-mail",
    whatsapp: "WhatsApp",
  },
  footer: {
    tagline: "Qualidade infinita, sem limites.",
    rights: "Todos os direitos reservados.",
  },
};

export const UI: Record<Lang, Dict> = { en, es, de, pt };
