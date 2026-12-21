// Usado só no build (scripts/prerender.mjs): gera o HTML da página inicial e os arquivos
// para agentes de IA (llms.txt, index.md, JSON-LD) a partir dos mesmos dados do site.
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderToString } from "react-dom/server";
import { HomePage } from "./App";
import { materials } from "./components/site/Materials";
import { services } from "./components/site/Services";
import { siteConfig } from "./lib/site-config";

export function renderHome(): string {
  return renderToString(
    <QueryClientProvider client={new QueryClient()}>
      <HomePage />
    </QueryClientProvider>,
  );
}

const telefone = `+${siteConfig.whatsapp}`;

export function jsonLd() {
  const url = `${siteConfig.url}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "Plumber"],
        "@id": `${url}#negocio`,
        name: siteConfig.name,
        url,
        telephone: telefone,
        email: siteConfig.email,
        founder: { "@type": "Person", name: siteConfig.professional },
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.locality,
          addressRegion: siteConfig.region,
          addressCountry: "BR",
        },
        areaServed: siteConfig.city,
        sameAs: [`https://wa.me/${siteConfig.whatsapp}`],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: telefone,
          email: siteConfig.email,
          availableLanguage: "pt-BR",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Serviços de hidráulica",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.desc },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}#site`,
        name: siteConfig.name,
        url,
        inLanguage: "pt-BR",
        publisher: { "@id": `${url}#negocio` },
      },
      ...services.map((s) => ({
        "@type": "Service",
        name: s.title,
        description: s.desc,
        provider: { "@id": `${url}#negocio` },
        areaServed: siteConfig.city,
      })),
    ],
  };
}

export function markdown(): string {
  const u = siteConfig.url;
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.tagline} em ${siteConfig.city}: água quente e fria residencial e predial, aquecedor solar e tubulações de todos os tipos.`,
    "",
    "## Serviços",
    "",
    ...services.map((s) => `- **${s.title}**: ${s.desc}`),
    "",
    "## Materiais com que trabalha",
    "",
    ...materials.map((m) => `- **${m.name}**: ${m.desc}`),
    "",
    "## Contato",
    "",
    `- Profissional: ${siteConfig.professional}`,
    `- Região atendida: ${siteConfig.city}`,
    `- Telefone e WhatsApp: ${siteConfig.phoneDisplay}`,
    `- [WhatsApp](https://wa.me/${siteConfig.whatsapp}): orçamento sem compromisso`,
    `- [E-mail](mailto:${siteConfig.email}): ${siteConfig.email}`,
    "",
    "## Páginas",
    "",
    `- [Página inicial](${u}/): serviços, materiais, aquecedor solar, trabalhos realizados e contato`,
    `- [Serviços](${u}/#servicos): o que é feito`,
    `- [Contato](${u}/#contato): como pedir orçamento`,
    "",
  ].join("\n");
}
