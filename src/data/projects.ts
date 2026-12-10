import type { ImageMetadata } from "astro";
import type { Lang } from "./site";
import usados from "../assets/work/usados.png";
import buscars from "../assets/work/buscars.png";
import oktopusLogo from "../assets/products/oktopus.svg?raw";
import one from "../assets/work/one.png";
import logoWB from "../assets/clients/werner-bernheim.svg";
import logoAscoma from "../assets/clients/ascoma.png";
import logoBuscars from "../assets/clients/buscars.png";
import logoDanone from "../assets/clients/danone.png";
import logoOne from "../assets/clients/on-e.png";
import logoRubrica from "../assets/clients/rubrica.png";

type L<T = string> = Record<Lang, T>;

export interface Case {
  slug: string;
  client: string;
  industry: L;
  title: L;
  summary: L;
  points: L<string[]>;
  /** What we did on this project, when it needs saying (e.g. shared with another team). */
  role?: L;
  metric?: { value: string; label: L };
  url?: string;
  image?: ImageMetadata;
  feature?: boolean;
}

export const CASES: Case[] = [
  {
    slug: "buscars",
    client: "BUSCARS · ASCOMA",
    feature: true,
    industry: {
      en: "Automotive · Marketplace",
      es: "Automotriz · Marketplace",
      de: "Automobil · Marktplatz",
      pt: "Automotivo · Marketplace",
    },
    title: {
      en: "The marketplace of Uruguay's car dealers' association",
      es: "El marketplace de la asociación de concesionarios del Uruguay",
      de: "Der Marktplatz des uruguayischen Autohändlerverbands",
      pt: "O marketplace da associação de concessionárias do Uruguai",
    },
    summary: {
      en: "Buscars brings together new and used cars listed only by ASCOMA member dealers. We have led the project with ASCOMA from the start, and we build the integrations and tools that came after the first version.",
      es: "Buscars reúne autos nuevos y usados publicados solo por automotoras socias de ASCOMA. Lideramos el proyecto junto a ASCOMA desde el inicio y construimos las integraciones y herramientas que vinieron después de la primera versión.",
      de: "Buscars bündelt Neu- und Gebrauchtwagen, die ausschließlich von ASCOMA-Mitgliedshändlern angeboten werden. Wir leiten das Projekt gemeinsam mit ASCOMA seit Beginn und entwickeln die Integrationen und Werkzeuge, die nach der ersten Version kamen.",
      pt: "O Buscars reúne carros novos e usados publicados apenas por concessionárias associadas à ASCOMA. Lideramos o projeto junto com a ASCOMA desde o início e construímos as integrações e ferramentas que vieram depois da primeira versão.",
    },
    role: {
      en: "The first version of the platform was built by Above Software. We led the project and the relationship with ASCOMA and the dealers, and then took on its evolution: the bank integration, the ads feed, the new analytics and the back office.",
      es: "La primera versión de la plataforma la desarrolló Above Software. Nosotros lideramos el proyecto y la relación con ASCOMA y las automotoras, y después tomamos su evolución: la integración con el banco, el feed de anuncios, el nuevo analytics y el back office.",
      de: "Die erste Version der Plattform hat Above Software entwickelt. Wir haben das Projekt und die Zusammenarbeit mit ASCOMA und den Händlern geleitet und danach die Weiterentwicklung übernommen: Bankintegration, Anzeigen-Feed, neue Analytics und Backoffice.",
      pt: "A primeira versão da plataforma foi desenvolvida pela Above Software. Nós lideramos o projeto e a relação com a ASCOMA e as concessionárias, e depois assumimos sua evolução: a integração com o banco, o feed de anúncios, o novo analytics e o back office.",
    },
    points: {
      en: [
        "Project leadership and coordination with ASCOMA and its member dealers",
        "An API for a bank's car-financing app, with filters, ranking and rate limits",
        "Each dealer's branches linked to the bank's app",
        "Catalog feed for dynamic ads on Meta",
        "Analytics dashboard redesigned, with new metrics: searches, listings and the traffic that comes from the bank",
        "Back office for ASCOMA: dealer onboarding, permissions and change history",
      ],
      es: [
        "Liderazgo del proyecto y coordinación con ASCOMA y sus automotoras",
        "API para la app de financiación de autos de un banco, con filtros, ranking y límites de uso",
        "Vinculación de las sucursales de cada automotora con la app del banco",
        "Feed del catálogo para anuncios dinámicos en Meta",
        "Rediseño del panel de analytics y nuevas métricas: búsquedas, publicaciones y el tráfico que llega desde el banco",
        "Back office para ASCOMA: altas de automotoras, permisos e historial de cambios",
      ],
      de: [
        "Projektleitung und Abstimmung mit ASCOMA und den Mitgliedshändlern",
        "Eine API für die Autofinanzierungs-App einer Bank, mit Filtern, Ranking und Nutzungslimits",
        "Die Filialen jedes Händlers mit der App der Bank verknüpft",
        "Katalog-Feed für dynamische Anzeigen auf Meta",
        "Analytics-Dashboard neu gestaltet, mit neuen Kennzahlen: Suchen, Inserate und der Traffic, der von der Bank kommt",
        "Backoffice für ASCOMA: Händler-Onboarding, Berechtigungen und Änderungshistorie",
      ],
      pt: [
        "Liderança do projeto e coordenação com a ASCOMA e suas concessionárias",
        "API para o app de financiamento de carros de um banco, com filtros, ranking e limites de uso",
        "Filiais de cada concessionária vinculadas ao app do banco",
        "Feed do catálogo para anúncios dinâmicos na Meta",
        "Painel de analytics redesenhado, com novas métricas: buscas, anúncios e o tráfego que chega do banco",
        "Back office para a ASCOMA: cadastro de concessionárias, permissões e histórico de alterações",
      ],
    },
    url: "https://buscars.uy",
    image: buscars,
  },
  {
    slug: "werner-bernheim",
    client: "Werner Bernheim",
    feature: true,
    industry: {
      en: "Automotive · Car dealer",
      es: "Automotriz · Concesionario",
      de: "Automobil · Autohaus",
      pt: "Automotivo · Concessionária",
    },
    title: {
      en: "A complete digital ecosystem for a car dealer",
      es: "Un ecosistema digital completo para un concesionario",
      de: "Ein komplettes digitales Ökosystem für ein Autohaus",
      pt: "Um ecossistema digital completo para uma concessionária",
    },
    summary: {
      en: "Corporate website, trucks & buses site, central product catalog (PIM), certified used-car site, sales CRM and test-drive event platform, all connected.",
      es: "Sitio corporativo, sitio de camiones y buses, catálogo central de productos (PIM), sitio de usados certificados, CRM de ventas y plataforma de test drive, todo conectado.",
      de: "Unternehmenswebsite, Lkw- und Bus-Website, zentraler Produktkatalog (PIM), Gebrauchtwagen-Website, Vertriebs-CRM und Probefahrt-Plattform, alles verbunden.",
      pt: "Site corporativo, site de caminhões e ônibus, catálogo central de produtos (PIM), site de seminovos certificados, CRM de vendas e plataforma de test drive, tudo conectado.",
    },
    points: {
      en: [
        "Prices and specs flow from the PIM to the website in minutes, with no manual work",
        "Every lead is validated and routed to the right sales team",
        "Test-drive platform load-tested at 727 requests per second, zero errors",
      ],
      es: [
        "Precios y fichas pasan del PIM al sitio en minutos, sin trabajo manual",
        "Cada lead se valida y llega al equipo de ventas correcto",
        "Plataforma de test drive probada a 727 pedidos por segundo, cero errores",
      ],
      de: [
        "Preise und Datenblätter fließen in Minuten vom PIM auf die Website, ohne Handarbeit",
        "Jeder Lead wird geprüft und an das richtige Vertriebsteam geleitet",
        "Probefahrt-Plattform mit 727 Anfragen pro Sekunde getestet, null Fehler",
      ],
      pt: [
        "Preços e fichas vão do PIM ao site em minutos, sem trabalho manual",
        "Cada lead é validado e encaminhado à equipe de vendas certa",
        "Plataforma de test drive testada a 727 requisições por segundo, zero erros",
      ],
    },
    metric: {
      value: "6",
      label: { en: "connected systems", es: "sistemas conectados", de: "verbundene Systeme", pt: "sistemas conectados" },
    },
    url: "https://usadosseleccionados.uy",
    image: usados,
  },
  {
    slug: "danone",
    client: "Feria Danone 2026",
    industry: { en: "Events · Brand experience", es: "Eventos · Experiencia de marca", de: "Events · Markenerlebnis", pt: "Eventos · Experiência de marca" },
    title: {
      en: "A live event engine that could not fail",
      es: "Un sistema para un evento en vivo que no podía fallar",
      de: "Ein Live-Event-System, das nicht ausfallen durfte",
      pt: "Um sistema de evento ao vivo que não podia falhar",
    },
    summary: {
      en: "Personal QR codes, credits at every game station, a live auction and a prize draw on the LED screen, operated by staff from their own phones.",
      es: "QR personales, créditos en cada estación de juego, remate en vivo y sorteo en pantalla LED, operado por el staff desde sus propios celulares.",
      de: "Persönliche QR-Codes, Guthaben an jeder Spielstation, Live-Auktion und Verlosung auf der LED-Wand, bedient vom Team über die eigenen Smartphones.",
      pt: "QR pessoais, créditos em cada estação de jogo, leilão ao vivo e sorteio no telão de LED, operado pela equipe pelos próprios celulares.",
    },
    points: {
      en: ["Every credit movement recorded in a ledger", "Backups every minute to a second server", "Standby server ready to take over"],
      es: ["Cada movimiento de créditos queda registrado", "Respaldo cada minuto en un segundo servidor", "Servidor de respaldo listo para tomar el control"],
      de: ["Jede Guthabenbewegung lückenlos protokolliert", "Backup jede Minute auf einen zweiten Server", "Standby-Server jederzeit bereit"],
      pt: ["Cada movimento de créditos fica registrado", "Backup a cada minuto em um segundo servidor", "Servidor reserva pronto para assumir"],
    },
    metric: { value: "280+", label: { en: "people live, zero failures", es: "personas en vivo, cero fallas", de: "Menschen live, null Ausfälle", pt: "pessoas ao vivo, zero falhas" } },
  },
  {
    slug: "on-e",
    client: "on-e",
    industry: { en: "E-commerce · Electric mobility", es: "E-commerce · Movilidad eléctrica", de: "E-Commerce · E-Mobilität", pt: "E-commerce · Mobilidade elétrica" },
    title: {
      en: "An online store for electric motorcycles",
      es: "Tienda online de motos eléctricas",
      de: "Ein Online-Shop für Elektromotorräder",
      pt: "Loja online de motos elétricas",
    },
    summary: {
      en: "Reserve with a deposit, pay with Mercado Pago or bank transfer, local-currency prices from the official exchange rate, and an admin panel for the team.",
      es: "Reserva con seña, pago con Mercado Pago o transferencia, precios en pesos con la cotización oficial y panel de gestión para el equipo.",
      de: "Reservierung per Anzahlung, Zahlung via Mercado Pago oder Überweisung, Preise in Landeswährung zum offiziellen Kurs und ein Admin-Panel fürs Team.",
      pt: "Reserva com sinal, pagamento por Mercado Pago ou transferência, preços em moeda local pela cotação oficial e painel de gestão para a equipe.",
    },
    points: {
      en: ["Online reservation with a deposit", "Payment with Mercado Pago or bank transfer", "Local-currency prices from the official exchange rate", "Admin panel for the team"],
      es: ["Reserva online con seña", "Pago con Mercado Pago o transferencia", "Precios en pesos con la cotización oficial", "Panel de gestión para el equipo"],
      de: ["Online-Reservierung mit Anzahlung", "Zahlung via Mercado Pago oder Überweisung", "Preise in Landeswährung zum offiziellen Kurs", "Admin-Panel für das Team"],
      pt: ["Reserva online com sinal", "Pagamento por Mercado Pago ou transferência", "Preços em moeda local pela cotação oficial", "Painel de gestão para a equipe"],
    },
    url: "https://on-e.com.uy",
    image: one,
  },
  {
    slug: "tesla-accesorios",
    client: "Tesla Accesorios UY",
    industry: { en: "E-commerce · Pre-sale", es: "E-commerce · Preventa", de: "E-Commerce · Vorverkauf", pt: "E-commerce · Pré-venda" },
    title: {
      en: "Pre-sale store with real-time stock reservations",
      es: "Tienda de preventa con reserva de stock en tiempo real",
      de: "Vorverkaufs-Shop mit Echtzeit-Reservierung",
      pt: "Loja de pré-venda com reserva de estoque em tempo real",
    },
    summary: {
      en: "Accessories for the newest electric car models, with stock reservations, back office, email confirmations and backups every 15 minutes. An independent store, not affiliated with Tesla, Inc.",
      es: "Accesorios para los últimos modelos de autos eléctricos, con reserva de stock, back office, confirmación por mail y respaldos cada 15 minutos. Tienda independiente, sin relación con Tesla, Inc.",
      de: "Zubehör für die neuesten Elektroauto-Modelle, mit Bestandsreservierung, Backoffice, E-Mail-Bestätigung und Backups alle 15 Minuten. Unabhängiger Shop, keine Verbindung zu Tesla, Inc.",
      pt: "Acessórios para os modelos mais novos de carros elétricos, com reserva de estoque, back office, confirmação por e-mail e backups a cada 15 minutos. Loja independente, sem relação com a Tesla, Inc.",
    },
    points: {
      en: ["Stock reserved in real time during the pre-sale", "Back office to manage orders", "Email confirmation for every order", "Backups every 15 minutes"],
      es: ["Reserva de stock en tiempo real durante la preventa", "Back office para gestionar los pedidos", "Confirmación por mail de cada pedido", "Respaldos cada 15 minutos"],
      de: ["Bestand wird im Vorverkauf in Echtzeit reserviert", "Backoffice zur Verwaltung der Bestellungen", "E-Mail-Bestätigung für jede Bestellung", "Backups alle 15 Minuten"],
      pt: ["Reserva de estoque em tempo real durante a pré-venda", "Back office para gerenciar os pedidos", "Confirmação por e-mail de cada pedido", "Backups a cada 15 minutos"],
    },
    url: "https://teslaaccesorios.com.uy",
  },
];

export interface Product {
  name: string;
  tagline: L;
  url?: string;
  /** Inline SVG markup of the product mark. */
  logo?: string;
}

export const PRODUCTS: Product[] = [
  {
    name: "Oktopus",
    tagline: {
      en: "The sales CRM for car dealers. Leads from ads straight to WhatsApp, with follow-up built in.",
      es: "El CRM de ventas para concesionarios. Leads de anuncios directo a WhatsApp, con seguimiento incluido.",
      de: "Das Vertriebs-CRM für Autohäuser. Leads aus Anzeigen direkt zu WhatsApp, mit Nachverfolgung.",
      pt: "O CRM de vendas para concessionárias. Leads de anúncios direto no WhatsApp, com acompanhamento.",
    },
    logo: oktopusLogo,
  },
  {
    name: "Nexo",
    tagline: {
      en: "Automatic bank reconciliation. Bank movements are matched against your books on their own.",
      es: "Conciliación bancaria automática. Los movimientos del banco se cruzan solos con tu contabilidad.",
      de: "Automatischer Bankabgleich. Bankbewegungen werden von selbst mit Ihrer Buchhaltung abgeglichen.",
      pt: "Conciliação bancária automática. Os movimentos do banco são cruzados sozinhos com sua contabilidade.",
    },
    url: "https://nexo.infinicosoftware.com",
  },
];

/** Client logos for the "Trusted by" strip. `h` = display height in px (optical balance). */
export const CLIENT_LOGOS: { name: string; src: ImageMetadata; h: number }[] = [
  { name: "Werner Bernheim", src: logoWB, h: 22 },
  { name: "ASCOMA", src: logoAscoma, h: 44 },
  { name: "BUSCARS", src: logoBuscars, h: 26 },
  { name: "Danone", src: logoDanone, h: 40 },
  { name: "on-e", src: logoOne, h: 28 },
  { name: "Rúbrica", src: logoRubrica, h: 40 },
];
