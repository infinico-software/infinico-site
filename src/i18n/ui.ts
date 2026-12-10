import type { Lang } from "../data/site";

export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  pt: "Português",
};

const en = {
  meta: {
    title: "Infinico Software | You grow the business. We take care of the systems.",
    description:
      "Infinico designs, builds and runs the software businesses depend on, and stands behind it in production. Websites, platforms, products and business systems. Montevideo, Uruguay.",
  },
  nav: {
    work: "Work",
    services: "Services",
    products: "Products",
    process: "Process",
    contact: "Contact",
    cta: "Let's talk",
    menu: "Menu",
    close: "Close menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Software studio · Montevideo",
    title1: "You grow the business.",
    title2: "We take care of the systems.",
    sub: "We learn how your business really works and take care of its software: we design it, build it and run it. For companies that already sell and can't afford systems that fail.",
    cta1: "Start a project",
    cta2: "See our work",
    loaded: "This page loaded in",
  },
  clients: { label: "Trusted by" },
  why: {
    eyebrow: "Why Infinico",
    title: "In the age of AI, anyone can write code. Understanding your business is another story.",
    items: [
      { title: "We understand your business", text: "Before any code, we learn how you sell, operate and decide. AI can write a function; it can't tell you which system your company actually needs." },
      { title: "We take care of it", text: "We don't hand over code and disappear. We run what we build: monitoring, backups, improvements. When something matters, you talk to a founder, not a ticket queue." },
      { title: "Proven when it counts", text: "Live events, launch days, sales peaks. We simulate real load on our systems before your first customer ever touches them." },
    ],
  },
  speed: {
    eyebrow: "Track record",
    title: "Proof, not promises.",
    sub: "And yes: everything we build is fast. Speed isn't our pitch. It's the standard.",
    stats: [
      { value: "0", unit: "errors", label: "at 727 requests per second, in the load tests before a launch" },
      { value: "280+", unit: "", label: "people using one of our systems at the same time, live, without a single failure" },
    ],
  },
  services: {
    eyebrow: "What we do",
    title: "We design it, build it and keep it running.",
    items: [
      {
        title: "Websites & platforms",
        text: "Corporate sites, marketplaces and online stores that load instantly and are built to bring in inquiries. Your team edits the content; nobody waits for a developer.",
      },
      {
        title: "Products & SaaS",
        text: "From idea to paying customers. We launch and run products of our own, so we think like owners, not like a vendor.",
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
    caseLink: "View case",
    back: "All projects",
    built: "What we did",
    role: "Our role",
    next: "Next project",
    ctaTitle: "Need something like this?",
    ctaText: "Tell us about your business. Martin replies personally.",
  },
  products: {
    eyebrow: "Our products",
    title: "We don't only build for others. We build our own.",
    sub: "Software we designed and run ourselves, built from what we learned working with our clients.",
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
    title1: "What system is",
    title2: "holding you back today?",
    sub: "Tell us in two lines. Martin replies personally, with concrete questions or a diagnosis proposal.",
    email: "Write to Martin",
    whatsapp: "Book 30 minutes on WhatsApp",
    mailSubject: "Project inquiry",
    waText: "Hi Martin, I'd like to book 30 minutes to talk about a system for my business.",
  },
  footer: {
    tagline: "Software we take care of.",
    rights: "All rights reserved.",
    brandOf: "Infinico Software is a brand of",
    contact: "Contact",
    privacy: "Privacy policy",
    terms: "Terms and conditions",
  },
};

export type Dict = typeof en;

const es: Dict = {
  meta: {
    title: "Infinico Software | Vos hacé crecer tu negocio. De los sistemas nos encargamos nosotros.",
    description:
      "Infinico diseña, construye y opera el software del que dependen las empresas, y responde por él en producción. Sitios, plataformas, productos y sistemas de gestión. Montevideo, Uruguay.",
  },
  nav: {
    work: "Proyectos",
    services: "Servicios",
    products: "Productos",
    process: "Proceso",
    contact: "Contacto",
    cta: "Hablemos",
    menu: "Menú",
    close: "Cerrar menú",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Estudio de software · Montevideo",
    title1: "Vos hacé crecer tu negocio.",
    title2: "De los sistemas nos encargamos nosotros.",
    sub: "Entendemos cómo funciona tu negocio y nos hacemos cargo de su software: lo diseñamos, lo construimos y lo operamos. Para empresas que ya venden y no pueden permitirse que sus sistemas fallen.",
    cta1: "Empezar un proyecto",
    cta2: "Ver proyectos",
    loaded: "Esta página cargó en",
  },
  clients: { label: "Confían en nosotros" },
  why: {
    eyebrow: "Por qué Infinico",
    title: "En la era de la IA, cualquiera escribe código. Entender tu negocio, no.",
    items: [
      { title: "Entendemos tu negocio", text: "Antes de escribir código, aprendemos cómo vendés, operás y decidís. La IA puede escribir una función; no puede decirte qué sistema necesita tu empresa." },
      { title: "Nos hacemos cargo", text: "No entregamos código y desaparecemos. Operamos lo que construimos: monitoreo, respaldos, mejoras. Cuando algo importa, hablás con un fundador, no con una fila de tickets." },
      { title: "Probado cuando importa", text: "Eventos en vivo, lanzamientos, picos de venta. Simulamos carga real sobre nuestros sistemas antes de que los toque tu primer cliente." },
    ],
  },
  speed: {
    eyebrow: "Resultados",
    title: "Pruebas, no promesas.",
    sub: "Y sí: todo lo que hacemos es rápido. La velocidad no es nuestro argumento. Es el estándar.",
    stats: [
      { value: "0", unit: "errores", label: "con 727 pedidos por segundo, en las pruebas de carga antes de un lanzamiento" },
      { value: "280+", unit: "", label: "personas usando uno de nuestros sistemas al mismo tiempo, en vivo, sin una sola falla" },
    ],
  },
  services: {
    eyebrow: "Qué hacemos",
    title: "Lo diseñamos, lo construimos y lo mantenemos funcionando.",
    items: [
      {
        title: "Sitios y plataformas",
        text: "Sitios corporativos, marketplaces y tiendas online que cargan al instante y están pensados para generar consultas. Tu equipo edita el contenido; nadie espera a un programador.",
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
    caseLink: "Ver caso",
    back: "Todos los proyectos",
    built: "Qué hicimos",
    role: "Nuestro rol",
    next: "Siguiente proyecto",
    ctaTitle: "¿Necesitás algo así?",
    ctaText: "Contanos de tu negocio. Martin te responde en persona.",
  },
  products: {
    eyebrow: "Productos propios",
    title: "No solo construimos para otros. También creamos los nuestros.",
    sub: "Software que diseñamos y operamos nosotros, nacido de lo que aprendimos trabajando con nuestros clientes.",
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
    title1: "¿Qué sistema",
    title2: "te está frenando hoy?",
    sub: "Contanos en dos líneas. Martin te responde en persona, con preguntas concretas o una propuesta de diagnóstico.",
    email: "Escribirle a Martin",
    whatsapp: "Agendar 30 min por WhatsApp",
    mailSubject: "Consulta por un proyecto",
    waText: "Hola Martin, quiero agendar 30 minutos para hablar de un sistema para mi negocio.",
  },
  footer: {
    tagline: "Software del que nos hacemos cargo.",
    rights: "Todos los derechos reservados.",
    brandOf: "Infinico Software es una marca de",
    contact: "Contacto",
    privacy: "Política de privacidad",
    terms: "Términos y condiciones",
  },
};

const de: Dict = {
  meta: {
    title: "Infinico Software | Sie lassen Ihr Geschäft wachsen. Um die Systeme kümmern wir uns.",
    description:
      "Infinico entwirft, entwickelt und betreibt die Software, von der Unternehmen abhängen, und steht im Livebetrieb dafür ein. Websites, Plattformen, Produkte und Geschäftssysteme. Montevideo, Uruguay.",
  },
  nav: {
    work: "Projekte",
    services: "Leistungen",
    products: "Produkte",
    process: "Ablauf",
    contact: "Kontakt",
    cta: "Kontakt aufnehmen",
    menu: "Menü",
    close: "Menü schließen",
    language: "Sprache",
  },
  hero: {
    eyebrow: "Software-Studio · Montevideo",
    title1: "Sie lassen Ihr Geschäft wachsen.",
    title2: "Um die Systeme kümmern wir uns.",
    sub: "Wir verstehen, wie Ihr Unternehmen wirklich funktioniert, und kümmern uns um seine Software: Wir entwerfen, entwickeln und betreiben sie. Für Unternehmen, die bereits verkaufen und sich keine Systemausfälle leisten können.",
    cta1: "Projekt starten",
    cta2: "Projekte ansehen",
    loaded: "Diese Seite lud in",
  },
  clients: { label: "Vertrauen uns" },
  why: {
    eyebrow: "Warum Infinico",
    title: "Im Zeitalter der KI kann jeder Code schreiben. Ihr Geschäft zu verstehen, ist etwas anderes.",
    items: [
      { title: "Wir verstehen Ihr Geschäft", text: "Bevor wir Code schreiben, lernen wir, wie Sie verkaufen, arbeiten und entscheiden. KI kann eine Funktion schreiben; sie kann Ihnen nicht sagen, welches System Ihr Unternehmen braucht." },
      { title: "Wir kümmern uns darum", text: "Wir liefern keinen Code ab und verschwinden. Wir betreiben, was wir bauen: Monitoring, Backups, Weiterentwicklung. Wenn es darauf ankommt, sprechen Sie mit einem Gründer, nicht mit einem Ticketsystem." },
      { title: "Bewährt, wenn es zählt", text: "Live-Events, Launch-Tage, Verkaufsspitzen. Wir simulieren echte Last auf unseren Systemen, bevor Ihr erster Kunde sie nutzt." },
    ],
  },
  speed: {
    eyebrow: "Ergebnisse",
    title: "Beweise statt Versprechen.",
    sub: "Und ja: Alles, was wir bauen, ist schnell. Geschwindigkeit ist nicht unser Argument. Sie ist der Standard.",
    stats: [
      { value: "0", unit: "Fehler", label: "bei 727 Anfragen pro Sekunde, in den Lasttests vor einem Launch" },
      { value: "280+", unit: "", label: "Menschen nutzten eines unserer Systeme gleichzeitig, live, ohne einen einzigen Ausfall" },
    ],
  },
  services: {
    eyebrow: "Leistungen",
    title: "Wir entwerfen es, entwickeln es und halten es am Laufen.",
    items: [
      {
        title: "Websites & Plattformen",
        text: "Unternehmensseiten, Marktplätze und Online-Shops, die sofort laden und darauf ausgelegt sind, Anfragen zu bringen. Ihr Team pflegt die Inhalte selbst.",
      },
      {
        title: "Produkte & SaaS",
        text: "Von der Idee bis zu zahlenden Kunden. Wir betreiben eigene Produkte und denken deshalb wie Eigentümer, nicht wie Dienstleister.",
      },
      {
        title: "Geschäftssysteme",
        text: "CRMs, Kataloge, Kalkulationstools, Backoffice. Software, die sich an Ihre Abläufe anpasst, nicht umgekehrt.",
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
    caseLink: "Projekt ansehen",
    back: "Alle Projekte",
    built: "Was wir gemacht haben",
    role: "Unsere Rolle",
    next: "Nächstes Projekt",
    ctaTitle: "Brauchen Sie so etwas?",
    ctaText: "Erzählen Sie uns von Ihrem Unternehmen. Martin antwortet persönlich.",
  },
  products: {
    eyebrow: "Eigene Produkte",
    title: "Wir bauen nicht nur für andere. Wir bauen auch unsere eigenen.",
    sub: "Software, die wir selbst entwickeln und betreiben, entstanden aus der Arbeit mit unseren Kunden.",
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
    title1: "Welches System",
    title2: "bremst Sie heute aus?",
    sub: "Beschreiben Sie es in zwei Zeilen. Martin antwortet persönlich, mit konkreten Fragen oder einem Vorschlag für eine Analyse.",
    email: "Martin schreiben",
    whatsapp: "30 Minuten per WhatsApp buchen",
    mailSubject: "Projektanfrage",
    waText: "Hallo Martin, ich möchte 30 Minuten buchen, um über ein System für mein Unternehmen zu sprechen.",
  },
  footer: {
    tagline: "Software, um die wir uns kümmern.",
    rights: "Alle Rechte vorbehalten.",
    brandOf: "Infinico Software ist eine Marke von",
    contact: "Kontakt",
    privacy: "Datenschutzerklärung",
    terms: "Allgemeine Geschäftsbedingungen",
  },
};

const pt: Dict = {
  meta: {
    title: "Infinico Software | Você faz seu negócio crescer. Dos sistemas, cuidamos nós.",
    description:
      "A Infinico projeta, desenvolve e opera o software do qual as empresas dependem, e responde por ele em produção. Sites, plataformas, produtos e sistemas de gestão. Montevidéu, Uruguai.",
  },
  nav: {
    work: "Projetos",
    services: "Serviços",
    products: "Produtos",
    process: "Processo",
    contact: "Contato",
    cta: "Vamos conversar",
    menu: "Menu",
    close: "Fechar menu",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Estúdio de software · Montevidéu",
    title1: "Você faz seu negócio crescer.",
    title2: "Dos sistemas, cuidamos nós.",
    sub: "Entendemos como seu negócio realmente funciona e cuidamos do software dele: projetamos, desenvolvemos e operamos. Para empresas que já vendem e não podem se dar ao luxo de ter sistemas que falham.",
    cta1: "Começar um projeto",
    cta2: "Ver projetos",
    loaded: "Esta página carregou em",
  },
  clients: { label: "Confiam em nós" },
  why: {
    eyebrow: "Por que a Infinico",
    title: "Na era da IA, qualquer um escreve código. Entender seu negócio, não.",
    items: [
      { title: "Entendemos seu negócio", text: "Antes de escrever código, aprendemos como você vende, opera e decide. A IA escreve uma função; não diz qual sistema sua empresa precisa." },
      { title: "Cuidamos de tudo", text: "Não entregamos código e sumimos. Operamos o que construímos: monitoramento, backups, melhorias. Quando algo importa, você fala com um fundador, não com uma fila de tickets." },
      { title: "Comprovado quando importa", text: "Eventos ao vivo, lançamentos, picos de vendas. Simulamos carga real em nossos sistemas antes que seu primeiro cliente os use." },
    ],
  },
  speed: {
    eyebrow: "Resultados",
    title: "Provas, não promessas.",
    sub: "E sim: tudo o que fazemos é rápido. Velocidade não é nosso argumento. É o padrão.",
    stats: [
      { value: "0", unit: "erros", label: "com 727 requisições por segundo, nos testes de carga antes de um lançamento" },
      { value: "280+", unit: "", label: "pessoas usando um de nossos sistemas ao mesmo tempo, ao vivo, sem nenhuma falha" },
    ],
  },
  services: {
    eyebrow: "O que fazemos",
    title: "Projetamos, desenvolvemos e mantemos funcionando.",
    items: [
      {
        title: "Sites e plataformas",
        text: "Sites corporativos, marketplaces e lojas online que carregam na hora e são pensados para gerar contatos. Sua equipe edita o conteúdo sem depender de programador.",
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
    caseLink: "Ver projeto",
    back: "Todos os projetos",
    built: "O que fizemos",
    role: "Nosso papel",
    next: "Próximo projeto",
    ctaTitle: "Precisa de algo assim?",
    ctaText: "Conte sobre seu negócio. Martin responde pessoalmente.",
  },
  products: {
    eyebrow: "Produtos próprios",
    title: "Não construímos só para outros. Também criamos os nossos.",
    sub: "Software que projetamos e operamos nós mesmos, nascido do que aprendemos trabalhando com nossos clientes.",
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
    title1: "Qual sistema",
    title2: "está travando você hoje?",
    sub: "Conte em duas linhas. Martin responde pessoalmente, com perguntas concretas ou uma proposta de diagnóstico.",
    email: "Escrever para Martin",
    whatsapp: "Agendar 30 min pelo WhatsApp",
    mailSubject: "Consulta sobre um projeto",
    waText: "Olá Martin, quero agendar 30 minutos para falar sobre um sistema para minha empresa.",
  },
  footer: {
    tagline: "Software do qual cuidamos.",
    rights: "Todos os direitos reservados.",
    brandOf: "Infinico Software é uma marca de",
    contact: "Contato",
    privacy: "Política de privacidade",
    terms: "Termos e condições",
  },
};

export const UI: Record<Lang, Dict> = { en, es, de, pt };
