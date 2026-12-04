/**
 * Identidade do produto num lugar só — manifest PWA, ícones, metadata e
 * links de suporte leem daqui. Renomear o produto = editar este arquivo.
 */
export const APP_CONFIG = {
  name: "Life OS",
  shortName: "Life OS",
  description: "Aplicações, proteína, água e peso em um só lugar para quem faz tratamento para emagrecer com prescrição médica.",
  brandColor: "#133621", // verde-garrafa (--island)
  backgroundColor: "#0b1d13", // --background (tema escuro)
  lightBackgroundColor: "#efeee6",
  url: "https://lifeos.vinnisantos.com.br",
  locale: "pt-BR",
  defaultTimezone: "America/Sao_Paulo",
} as const;

/** Tamanhos gerados por src/app/pwa-icon/[size]/route.tsx. */
export const PWA_ICON_SIZES = [192, 512] as const;
