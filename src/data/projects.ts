import type { ImageMetadata } from "astro";
import type { Lang } from "./site";
import usados from "../assets/work/usados.png";
import buscars from "../assets/work/buscars.png";
import oktopusLogo from "../assets/products/oktopus.svg?raw";
import one from "../assets/work/one.png";

type L<T = string> = Record<Lang, T>;

export interface Case {
  slug: string;
  client: string;
  industry: L;
  title: L;
  summary: L;
  points: L<string[]>;
  metric?: { value: string; label: L };
  url?: string;
  image?: ImageMetadata;
  feature?: boolean;
}

export const CASES: Case[] = [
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
      en: "A complete digital ecosystem for a leading car dealer",
      es: "Un ecosistema digital completo para un concesionario líder",
      de: "Ein komplettes digitales Ökosystem für ein führendes Autohaus",
      pt: "Um ecossistema digital completo para uma concessionária líder",
    },
    summary: {
      en: "Corporate website, trucks & buses site, central product catalog (PIM), certified used-car site, sales CRM and test-drive event platform — all connected.",
      es: "Sitio corporativo, sitio de camiones y buses, catálogo central de productos (PIM), sitio de usados certificados, CRM de ventas y plataforma de test drive — todo conectado.",
      de: "Unternehmenswebsite, Lkw- und Bus-Website, zentraler Produktkatalog (PIM), Gebrauchtwagen-Website, Vertriebs-CRM und Probefahrt-Plattform — alles verbunden.",
      pt: "Site corporativo, site de caminhões e ônibus, catálogo central de produtos (PIM), site de seminovos certificados, CRM de vendas e plataforma de test drive — tudo conectado.",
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
      en: "New and used cars from verified ASCOMA members only. Stock imports from dealer systems, a Meta catalog feed for ads, an analytics dashboard and an API consumed by a bank's car-financing app.",
      es: "Autos nuevos y usados solo de socios verificados de ASCOMA. Importación de stock desde los sistemas de cada concesionario, feed de catálogo para anuncios en Meta, dashboard de analytics y una API que consume la app de financiación de un banco.",
      de: "Neu- und Gebrauchtwagen ausschließlich von verifizierten ASCOMA-Mitgliedern. Bestandsimport aus Händlersystemen, Meta-Katalogfeed für Anzeigen, Analytics-Dashboard und eine API für die Autofinanzierungs-App einer Bank.",
      pt: "Carros novos e usados apenas de associados verificados da ASCOMA. Importação de estoque dos sistemas das concessionárias, feed de catálogo para anúncios na Meta, dashboard de analytics e uma API usada pelo app de financiamento de um banco.",
    },
    points: {
      en: ["Automatic stock sync from dealer platforms", "Integration with a bank's financing app", "Meta catalog for dynamic ads"],
      es: ["Sincronización automática de stock", "Integración con la app de financiación de un banco", "Catálogo de Meta para anuncios dinámicos"],
      de: ["Automatischer Bestandsabgleich", "Integration in die Finanzierungs-App einer Bank", "Meta-Katalog für dynamische Anzeigen"],
      pt: ["Sincronização automática de estoque", "Integração com o app de financiamento de um banco", "Catálogo da Meta para anúncios dinâmicos"],
    },
    url: "https://buscars.uy",
    image: buscars,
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
    points: { en: [], es: [], de: [], pt: [] },
    url: "https://on-e.com.uy",
    image: one,
  },
  {
    slug: "sellanes",
    client: "Sellanes",
    industry: { en: "Logistics · Trucking", es: "Logística · Transporte", de: "Logistik · Transport", pt: "Logística · Transporte" },
    title: {
      en: "Freight quoting and fleet management",
      es: "Cotizador de fletes y gestión de flota",
      de: "Frachtkalkulation und Flottenmanagement",
      pt: "Cotação de fretes e gestão de frota",
    },
    summary: {
      en: "Exact cost per trip across two countries — fuel, wages, tolls, wear, insurance and empty legs — with sensitivity analysis and GPS fleet sync.",
      es: "Costo exacto por viaje en dos países — combustible, sueldos, peajes, desgaste, seguros y tramos vacíos — con análisis de sensibilidad y sincronización GPS de la flota.",
      de: "Exakte Kosten pro Fahrt über zwei Länder — Kraftstoff, Löhne, Maut, Verschleiß, Versicherung und Leerfahrten — mit Sensitivitätsanalyse und GPS-Anbindung der Flotte.",
      pt: "Custo exato por viagem em dois países — combustível, salários, pedágios, desgaste, seguros e trechos vazios — com análise de sensibilidade e sincronização GPS da frota.",
    },
    points: { en: [], es: [], de: [], pt: [] },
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
      en: "Accessories for the newest electric car models, with stock reservations, back office, email confirmations and backups every 15 minutes.",
      es: "Accesorios para los últimos modelos de autos eléctricos, con reserva de stock, back office, confirmación por mail y respaldos cada 15 minutos.",
      de: "Zubehör für die neuesten Elektroauto-Modelle, mit Bestandsreservierung, Backoffice, E-Mail-Bestätigung und Backups alle 15 Minuten.",
      pt: "Acessórios para os modelos mais novos de carros elétricos, com reserva de estoque, back office, confirmação por e-mail e backups a cada 15 minutos.",
    },
    points: { en: [], es: [], de: [], pt: [] },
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
    name: "Nexo",
    tagline: {
      en: "Bank reconciliation, automated. Hours of accounting work, done in seconds.",
      es: "Conciliación bancaria automática. Horas de trabajo contable, resueltas en segundos.",
      de: "Automatischer Bankabgleich. Stunden an Buchhaltung, in Sekunden erledigt.",
      pt: "Conciliação bancária automática. Horas de trabalho contábil, resolvidas em segundos.",
    },
    url: "https://nexo.infinicosoftware.com",
  },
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
    name: "OpenBook",
    tagline: {
      en: "Online booking for salons and barbershops. Reminders, reviews and calendar sync.",
      es: "Reservas online para peluquerías y barberías. Recordatorios, reseñas y calendario sincronizado.",
      de: "Online-Buchung für Salons und Barbershops. Erinnerungen, Bewertungen, Kalender-Sync.",
      pt: "Agendamento online para salões e barbearias. Lembretes, avaliações e agenda sincronizada.",
    },
    url: "https://openbook.infinicosoftware.com",
  },
  {
    name: "InfiniQR",
    tagline: {
      en: "Dynamic QR codes. Change the destination anytime, without reprinting.",
      es: "Códigos QR dinámicos. Cambiá el destino cuando quieras, sin reimprimir.",
      de: "Dynamische QR-Codes. Ziel jederzeit ändern, ohne neu zu drucken.",
      pt: "QR codes dinâmicos. Mude o destino quando quiser, sem reimprimir.",
    },
    url: "https://qr.infinicosoftware.com",
  },
];

export const CLIENT_NAMES = ["Werner Bernheim", "ASCOMA", "BUSCARS", "Danone", "Rúbrica", "Sellanes", "on-e"];
