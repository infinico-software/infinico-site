import type { APIRoute, GetStaticPaths } from "astro";
import { PROFILES, COMPANY } from "../../../data/site";

export const getStaticPaths = (() =>
  Object.keys(PROFILES).map((person) => ({ params: { person } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const p = PROFILES[params.person as keyof typeof PROFILES];
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${p.lastName};${p.firstName};;;`,
    `FN:${p.firstName} ${p.lastName}`,
    `ORG:${COMPANY.name}`,
    `TITLE:${p.role.en}`,
    `EMAIL;TYPE=WORK:${p.email}`,
    `TEL;TYPE=CELL:+${p.phone}`,
    `URL:${COMPANY.url}`,
    ...(p.linkedin ? [`X-SOCIALPROFILE;TYPE=linkedin:${p.linkedin}`] : []),
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n"), {
    headers: { "Content-Type": "text/vcard; charset=utf-8" },
  });
};
