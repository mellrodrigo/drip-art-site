// Edite aqui os dados de contato e identidade do profissional.
export const siteConfig = {
  name: "Renato Hidráulica",
  tagline: "Instalações & Manutenção Hidráulica",
  professional: "Renato",
  // Telefone no formato internacional, somente números (DDI + DDD + número)
  whatsapp: "5514998629458",
  phoneDisplay: "(14) 99862-9458",
  email: "contato@renatohidraulica.com.br",
  city: "Andradina e Região",
  // Cidade-base e UF, usadas nos dados estruturados (JSON-LD) para buscadores e IAs
  locality: "Andradina",
  region: "SP",
  // Endereço público do site (sem barra no fim)
  url: "https://renatohidraulica.com.br",
  whatsappMessage: "Olá! Vim pelo site e gostaria de um orçamento.",
};

export const whatsappLink = (message = siteConfig.whatsappMessage) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
