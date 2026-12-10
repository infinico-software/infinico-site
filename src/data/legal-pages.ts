// Copy for the contact, privacy and terms pages, per language.
import { LEGAL, type Lang, type PageKey } from "./site";

export interface Section {
  h: string;
  p: string[];
}
export interface PageCopy {
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: Section[];
}

/** Labels shared by the three pages. */
export const LABELS: Record<
  Lang,
  { updated: string; date: string; owner: string; rut: string; address: string; phone: string; email: string; whatsapp: string; writeEmail: string; mailSubject: string }
> = {
  es: { updated: "Última actualización", date: "10 de diciembre de 2026", owner: "Titular", rut: "RUT", address: "Dirección", phone: "Teléfono", email: "Correo", whatsapp: "Escribir por WhatsApp", writeEmail: "Enviar un correo", mailSubject: "Consulta" },
  en: { updated: "Last updated", date: "December 10, 2026", owner: "Owner", rut: "RUT", address: "Address", phone: "Phone", email: "Email", whatsapp: "Write on WhatsApp", writeEmail: "Send an email", mailSubject: "Inquiry" },
  de: { updated: "Letzte Aktualisierung", date: "10. Dezember 2026", owner: "Inhaber", rut: "RUT", address: "Adresse", phone: "Telefon", email: "E-Mail", whatsapp: "Per WhatsApp schreiben", writeEmail: "E-Mail senden", mailSubject: "Anfrage" },
  pt: { updated: "Última atualização", date: "10 de dezembro de 2026", owner: "Titular", rut: "RUT", address: "Endereço", phone: "Telefone", email: "E-mail", whatsapp: "Escrever no WhatsApp", writeEmail: "Enviar um e-mail", mailSubject: "Consulta" },
};

const N = LEGAL.name;
const R = LEGAL.rut;
const A = LEGAL.address;
const E = LEGAL.email;

export const PAGES: Record<PageKey, Record<Lang, PageCopy>> = {
  contact: {
    es: {
      title: "Contacto | Infinico Software",
      description: "Datos de contacto y datos legales de Infinico Software, marca de BERNHEIM BASILE MARTIN. Montevideo, Uruguay.",
      h1: "Contacto",
      intro: "Contanos en pocas líneas qué necesitás. Te respondemos por correo o por WhatsApp.",
      sections: [],
    },
    en: {
      title: "Contact | Infinico Software",
      description: "Contact and legal details of Infinico Software, a brand of BERNHEIM BASILE MARTIN. Montevideo, Uruguay.",
      h1: "Contact",
      intro: "Tell us in a few lines what you need. We reply by email or on WhatsApp.",
      sections: [],
    },
    de: {
      title: "Kontakt | Infinico Software",
      description: "Kontakt- und Rechtsangaben von Infinico Software, einer Marke von BERNHEIM BASILE MARTIN. Montevideo, Uruguay.",
      h1: "Kontakt",
      intro: "Schreiben Sie uns in wenigen Zeilen, was Sie brauchen. Wir antworten per E-Mail oder WhatsApp.",
      sections: [],
    },
    pt: {
      title: "Contato | Infinico Software",
      description: "Dados de contato e dados legais da Infinico Software, marca de BERNHEIM BASILE MARTIN. Montevidéu, Uruguai.",
      h1: "Contato",
      intro: "Conte em poucas linhas o que você precisa. Respondemos por e-mail ou pelo WhatsApp.",
      sections: [],
    },
  },

  privacy: {
    es: {
      title: "Política de privacidad | Infinico Software",
      description: "Qué datos trata el sitio de Infinico Software, qué cookie usa y cómo ejercer tus derechos según la Ley 18.331 de Uruguay.",
      h1: "Política de privacidad",
      intro: "Este sitio recoge muy poco. Acá explicamos qué datos se tratan, para qué y cómo ejercer tus derechos.",
      sections: [
        { h: "Responsable", p: [`El responsable del tratamiento de los datos personales es ${N} (RUT ${R}), titular de la marca Infinico Software, con domicilio en ${A}. Contacto: ${E}.`] },
        { h: "Qué datos recoge el sitio", p: [
          "El sitio es estático y no tiene formularios. No usamos herramientas de analítica, píxeles de seguimiento ni publicidad.",
          "El sitio se aloja en GitHub Pages. GitHub puede registrar direcciones IP y datos técnicos de las visitas en sus registros de servidor, según sus propias políticas.",
        ] },
        { h: "Cookies", p: ["Usamos una única cookie propia, llamada «lang». Guarda solo el idioma que elegiste para recordarlo en tu próxima visita. No contiene datos personales ni sirve para identificarte o seguirte."] },
        { h: "Mensajes por correo o WhatsApp", p: [
          "Solo recibimos datos personales cuando nos escribís por correo electrónico o por WhatsApp. Los usamos únicamente para responderte y para prestarte los servicios que nos pidas.",
          "WhatsApp es un servicio de un tercero y se rige por sus propias condiciones y su propia política de privacidad.",
        ] },
        { h: "Venta y cesión de datos", p: ["No vendemos tus datos ni los cedemos a terceros con fines publicitarios."] },
        { h: "Tus derechos", p: [
          `De acuerdo con la Ley 18.331 de Protección de Datos Personales de Uruguay, tenés derecho de acceso, rectificación, actualización, inclusión y supresión de tus datos. Para ejercerlos, escribí a ${E}.`,
          "Si considerás que tus derechos no fueron atendidos, podés presentar un reclamo ante la Unidad Reguladora y de Control de Datos Personales (URCDP).",
        ] },
        { h: "Cambios", p: ["Si esta política cambia, publicaremos la nueva versión en esta página con su fecha de actualización."] },
      ],
    },
    en: {
      title: "Privacy policy | Infinico Software",
      description: "What data the Infinico Software website handles, which cookie it uses and how to exercise your rights under Uruguayan Law 18,331.",
      h1: "Privacy policy",
      intro: "This site collects very little. Here we explain what data is handled, why, and how to exercise your rights.",
      sections: [
        { h: "Controller", p: [`The controller of personal data is ${N} (RUT ${R}), owner of the Infinico Software brand, located at ${A}. Contact: ${E}.`] },
        { h: "What data the site collects", p: [
          "The site is static and has no forms. We do not use analytics tools, tracking pixels or advertising.",
          "The site is hosted on GitHub Pages. GitHub may log IP addresses and technical data about visits in its server logs, under its own policies.",
        ] },
        { h: "Cookies", p: ["We use a single first-party cookie, called \"lang\". It stores only the language you chose so it can be remembered on your next visit. It contains no personal data and is not used to identify or track you."] },
        { h: "Messages by email or WhatsApp", p: [
          "We only receive personal data when you write to us by email or WhatsApp. We use it only to reply to you and to provide the services you ask for.",
          "WhatsApp is a third-party service and is governed by its own terms and privacy policy.",
        ] },
        { h: "Sale and sharing of data", p: ["We do not sell your data and we do not share it with third parties for advertising."] },
        { h: "Your rights", p: [
          `Under Uruguayan Law 18,331 on Personal Data Protection (Ley 18.331), you have the right of access, rectification, update, inclusion and deletion of your data. To exercise them, write to ${E}.`,
          "If you believe your rights have not been honored, you may file a complaint with the Personal Data Regulatory and Control Unit (URCDP).",
        ] },
        { h: "Changes", p: ["If this policy changes, we will publish the new version on this page with its update date."] },
      ],
    },
    de: {
      title: "Datenschutzerklärung | Infinico Software",
      description: "Welche Daten die Website von Infinico Software verarbeitet, welches Cookie sie nutzt und wie Sie Ihre Rechte nach dem uruguayischen Gesetz 18.331 ausüben.",
      h1: "Datenschutzerklärung",
      intro: "Diese Website erhebt sehr wenig. Hier erklären wir, welche Daten verarbeitet werden, wozu, und wie Sie Ihre Rechte ausüben.",
      sections: [
        { h: "Verantwortlicher", p: [`Verantwortlich für die Verarbeitung personenbezogener Daten ist ${N} (RUT ${R}), Inhaber der Marke Infinico Software, ${A}. Kontakt: ${E}.`] },
        { h: "Welche Daten die Website erhebt", p: [
          "Die Website ist statisch und hat keine Formulare. Wir verwenden keine Analysetools, keine Tracking-Pixel und keine Werbung.",
          "Die Website wird bei GitHub Pages gehostet. GitHub kann IP-Adressen und technische Daten der Besuche in seinen Server-Logs erfassen, gemäß den eigenen Richtlinien.",
        ] },
        { h: "Cookies", p: ["Wir verwenden ein einziges eigenes Cookie namens \"lang\". Es speichert nur die von Ihnen gewählte Sprache, damit sie beim nächsten Besuch wiedererkannt wird. Es enthält keine personenbezogenen Daten und dient weder der Identifizierung noch der Verfolgung."] },
        { h: "Nachrichten per E-Mail oder WhatsApp", p: [
          "Personenbezogene Daten erhalten wir nur, wenn Sie uns per E-Mail oder WhatsApp schreiben. Wir verwenden sie ausschließlich, um Ihnen zu antworten und die gewünschten Leistungen zu erbringen.",
          "WhatsApp ist ein Dienst eines Dritten und unterliegt dessen eigenen Bedingungen und Datenschutzrichtlinien.",
        ] },
        { h: "Verkauf und Weitergabe von Daten", p: ["Wir verkaufen Ihre Daten nicht und geben sie nicht zu Werbezwecken an Dritte weiter."] },
        { h: "Ihre Rechte", p: [
          `Nach dem uruguayischen Gesetz 18.331 zum Schutz personenbezogener Daten (Ley 18.331) haben Sie das Recht auf Auskunft, Berichtigung, Aktualisierung, Aufnahme und Löschung Ihrer Daten. Zur Ausübung schreiben Sie an ${E}.`,
          "Wenn Sie der Ansicht sind, dass Ihre Rechte nicht beachtet wurden, können Sie sich bei der Aufsichtsbehörde Unidad Reguladora y de Control de Datos Personales (URCDP) beschweren.",
        ] },
        { h: "Änderungen", p: ["Ändert sich diese Erklärung, veröffentlichen wir die neue Fassung mit Aktualisierungsdatum auf dieser Seite."] },
      ],
    },
    pt: {
      title: "Política de privacidade | Infinico Software",
      description: "Que dados o site da Infinico Software trata, que cookie usa e como exercer seus direitos conforme a Lei 18.331 do Uruguai.",
      h1: "Política de privacidade",
      intro: "Este site coleta muito pouco. Aqui explicamos que dados são tratados, para quê e como exercer seus direitos.",
      sections: [
        { h: "Responsável", p: [`O responsável pelo tratamento dos dados pessoais é ${N} (RUT ${R}), titular da marca Infinico Software, com endereço em ${A}. Contato: ${E}.`] },
        { h: "Que dados o site coleta", p: [
          "O site é estático e não tem formulários. Não usamos ferramentas de análise, pixels de rastreamento nem publicidade.",
          "O site está hospedado no GitHub Pages. O GitHub pode registrar endereços IP e dados técnicos das visitas em seus registros de servidor, conforme suas próprias políticas.",
        ] },
        { h: "Cookies", p: ["Usamos um único cookie próprio, chamado \"lang\". Ele guarda apenas o idioma que você escolheu, para lembrá-lo na próxima visita. Não contém dados pessoais nem serve para identificar ou rastrear você."] },
        { h: "Mensagens por e-mail ou WhatsApp", p: [
          "Só recebemos dados pessoais quando você nos escreve por e-mail ou WhatsApp. Usamos esses dados apenas para responder e para prestar os serviços que você pedir.",
          "O WhatsApp é um serviço de terceiros e se rege por seus próprios termos e sua própria política de privacidade.",
        ] },
        { h: "Venda e cessão de dados", p: ["Não vendemos seus dados nem os cedemos a terceiros para fins publicitários."] },
        { h: "Seus direitos", p: [
          `De acordo com a Lei 18.331 de Proteção de Dados Pessoais do Uruguai (Ley 18.331), você tem direito de acesso, retificação, atualização, inclusão e exclusão dos seus dados. Para exercê-los, escreva para ${E}.`,
          "Se considerar que seus direitos não foram atendidos, você pode apresentar uma reclamação à Unidad Reguladora y de Control de Datos Personales (URCDP).",
        ] },
        { h: "Alterações", p: ["Se esta política mudar, publicaremos a nova versão nesta página com a data de atualização."] },
      ],
    },
  },

  terms: {
    es: {
      title: "Términos y condiciones | Infinico Software",
      description: "Condiciones de uso del sitio web de Infinico Software, marca de BERNHEIM BASILE MARTIN. Ley aplicable: Uruguay.",
      h1: "Términos y condiciones",
      intro: "Estas son las condiciones de uso de este sitio web. Si seguís navegándolo, las aceptás.",
      sections: [
        { h: "Titular del sitio", p: [`Este sitio pertenece a ${N} (RUT ${R}), titular de la marca Infinico Software, con domicilio en ${A}.`] },
        { h: "Contenido informativo", p: ["El contenido del sitio es informativo. Hacemos lo posible por mantenerlo actualizado y correcto, pero no garantizamos que esté libre de errores ni que sea adecuado para un fin particular. Nada en el sitio constituye una oferta vinculante."] },
        { h: "Propiedad intelectual", p: [
          "Los textos, diseños, código y marcas de Infinico Software son de su titular. No pueden copiarse ni reutilizarse sin autorización previa.",
          "Los logos y nombres de clientes que aparecen en el sitio pertenecen a sus respectivos dueños y se muestran solo para referenciar trabajos realizados.",
        ] },
        { h: "Enlaces externos", p: ["El sitio puede enlazar a páginas de terceros. No controlamos su contenido ni somos responsables de él."] },
        { h: "Proyectos y servicios", p: ["Los trabajos para clientes se rigen por la propuesta o el contrato firmado para cada proyecto, no por este sitio."] },
        { h: "Ley aplicable y jurisdicción", p: ["Estos términos se rigen por las leyes de la República Oriental del Uruguay. Cualquier controversia se someterá a los tribunales de Montevideo."] },
        { h: "Contacto", p: [`Para cualquier consulta sobre estos términos, escribí a ${E}.`] },
      ],
    },
    en: {
      title: "Terms and conditions | Infinico Software",
      description: "Terms of use of the Infinico Software website, a brand of BERNHEIM BASILE MARTIN. Governing law: Uruguay.",
      h1: "Terms and conditions",
      intro: "These are the terms of use of this website. By continuing to browse it, you accept them.",
      sections: [
        { h: "Site owner", p: [`This site belongs to ${N} (RUT ${R}), owner of the Infinico Software brand, located at ${A}.`] },
        { h: "Informational content", p: ["The content of the site is informational. We do our best to keep it current and accurate, but we do not guarantee that it is free of errors or suitable for any particular purpose. Nothing on the site is a binding offer."] },
        { h: "Intellectual property", p: [
          "The texts, designs, code and marks of Infinico Software belong to their owner. They may not be copied or reused without prior permission.",
          "Client logos and names shown on the site belong to their respective owners and are displayed only to reference work we have done.",
        ] },
        { h: "External links", p: ["The site may link to third-party pages. We do not control their content and are not responsible for it."] },
        { h: "Projects and services", p: ["Work for clients is governed by the proposal or contract signed for each project, not by this site."] },
        { h: "Governing law and jurisdiction", p: ["These terms are governed by the laws of the Oriental Republic of Uruguay. Any dispute will be submitted to the courts of Montevideo."] },
        { h: "Contact", p: [`For any question about these terms, write to ${E}.`] },
      ],
    },
    de: {
      title: "Allgemeine Geschäftsbedingungen | Infinico Software",
      description: "Nutzungsbedingungen der Website von Infinico Software, einer Marke von BERNHEIM BASILE MARTIN. Anwendbares Recht: Uruguay.",
      h1: "Allgemeine Geschäftsbedingungen",
      intro: "Dies sind die Nutzungsbedingungen dieser Website. Mit der weiteren Nutzung stimmen Sie ihnen zu.",
      sections: [
        { h: "Inhaber der Website", p: [`Diese Website gehört ${N} (RUT ${R}), Inhaber der Marke Infinico Software, ${A}.`] },
        { h: "Informative Inhalte", p: ["Die Inhalte der Website dienen der Information. Wir bemühen uns, sie aktuell und korrekt zu halten, übernehmen aber keine Gewähr für Fehlerfreiheit oder Eignung für einen bestimmten Zweck. Nichts auf der Website stellt ein verbindliches Angebot dar."] },
        { h: "Geistiges Eigentum", p: [
          "Texte, Designs, Code und Marken von Infinico Software gehören ihrem Inhaber. Sie dürfen ohne vorherige Erlaubnis weder kopiert noch weiterverwendet werden.",
          "Logos und Namen von Kunden auf der Website gehören ihren jeweiligen Inhabern und werden nur gezeigt, um auf ausgeführte Arbeiten zu verweisen.",
        ] },
        { h: "Externe Links", p: ["Die Website kann auf Seiten Dritter verweisen. Wir haben keinen Einfluss auf deren Inhalte und übernehmen dafür keine Verantwortung."] },
        { h: "Projekte und Leistungen", p: ["Arbeiten für Kunden unterliegen dem jeweils unterzeichneten Angebot bzw. Vertrag und nicht dieser Website."] },
        { h: "Anwendbares Recht und Gerichtsstand", p: ["Diese Bedingungen unterliegen dem Recht der Republik Östlich des Uruguay. Streitigkeiten werden den Gerichten in Montevideo vorgelegt."] },
        { h: "Kontakt", p: [`Bei Fragen zu diesen Bedingungen schreiben Sie an ${E}.`] },
      ],
    },
    pt: {
      title: "Termos e condições | Infinico Software",
      description: "Condições de uso do site da Infinico Software, marca de BERNHEIM BASILE MARTIN. Lei aplicável: Uruguai.",
      h1: "Termos e condições",
      intro: "Estas são as condições de uso deste site. Ao continuar navegando, você as aceita.",
      sections: [
        { h: "Titular do site", p: [`Este site pertence a ${N} (RUT ${R}), titular da marca Infinico Software, com endereço em ${A}.`] },
        { h: "Conteúdo informativo", p: ["O conteúdo do site é informativo. Fazemos o possível para mantê-lo atualizado e correto, mas não garantimos que esteja livre de erros nem que seja adequado para um fim específico. Nada no site constitui uma oferta vinculante."] },
        { h: "Propriedade intelectual", p: [
          "Os textos, designs, código e marcas da Infinico Software pertencem ao seu titular. Não podem ser copiados nem reutilizados sem autorização prévia.",
          "Os logos e nomes de clientes que aparecem no site pertencem aos seus respectivos donos e são exibidos apenas para referenciar trabalhos realizados.",
        ] },
        { h: "Links externos", p: ["O site pode conter links para páginas de terceiros. Não controlamos o conteúdo delas nem somos responsáveis por ele."] },
        { h: "Projetos e serviços", p: ["Os trabalhos para clientes são regidos pela proposta ou pelo contrato assinado para cada projeto, não por este site."] },
        { h: "Lei aplicável e foro", p: ["Estes termos são regidos pelas leis da República Oriental do Uruguai. Qualquer controvérsia será submetida aos tribunais de Montevidéu."] },
        { h: "Contato", p: [`Para qualquer dúvida sobre estes termos, escreva para ${E}.`] },
      ],
    },
  },
};
