/**
 * Barreiras anti-robô do cadastro, sem serviço externo:
 * - honeypot: campo invisível que humanos nunca preenchem;
 * - tempo mínimo: medido no próprio navegador (sem diferença de relógio com o
 *   servidor); robôs que não rodam JS mandam o campo vazio;
 * - e-mail descartável: domínios temporários usados em cadastros falsos.
 */

export const HONEYPOT_FIELD = "website";
export const ELAPSED_FIELD = "form_elapsed_ms";
/** Ninguém preenche nome, e-mail, senha duas vezes e o consentimento em menos disso. */
export const MIN_FILL_MS = 3000;

export type BotVerdict = { bot: false } | { bot: true; reason: "honeypot" | "no_timing" | "too_fast" };

export function checkBotSignals(honeypot: unknown, elapsedMs: unknown): BotVerdict {
  if (typeof honeypot === "string" && honeypot.trim() !== "") return { bot: true, reason: "honeypot" };
  const elapsed = typeof elapsedMs === "string" ? Number(elapsedMs) : NaN;
  if (!Number.isFinite(elapsed) || elapsed <= 0) return { bot: true, reason: "no_timing" };
  if (elapsed < MIN_FILL_MS) return { bot: true, reason: "too_fast" };
  return { bot: false };
}

/**
 * Nomes de provedores de e-mail temporário. Compara com cada parte do domínio,
 * então "euploading" barra euploading.com, euploading.net, x.euploading.org…
 */
const DISPOSABLE_NAMES = new Set([
  "euploading",
  "mailinator",
  "guerrillamail",
  "guerrillamailblock",
  "sharklasers",
  "10minutemail",
  "10minemail",
  "20minutemail",
  "tempmail",
  "temp-mail",
  "tempmailo",
  "tempail",
  "tmpmail",
  "tmpeml",
  "yopmail",
  "trashmail",
  "getnada",
  "dispostable",
  "maildrop",
  "throwawaymail",
  "mailnesia",
  "emailondeck",
  "moakt",
  "fakeinbox",
  "mohmal",
  "burnermail",
  "mintemail",
  "spamgourmet",
  "emailfake",
  "1secmail",
  "mailcatch",
  "mytemp",
  "inboxkitten",
  "fakemail",
  "spambox",
  "mailpoof",
  "luxusmail",
  "dropmail",
]);

/** Domínios inteiros (quando o nome sozinho é genérico demais para a lista acima). */
const DISPOSABLE_DOMAINS = new Set(["grr.la", "mail.tm", "mail.gw", "tempr.email", "discard.email", "minuteinbox.com"]);

export function isDisposableEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1];
  if (!domain) return false;
  if (DISPOSABLE_DOMAINS.has(domain)) return true;
  const labels = domain.split(".");
  // Ignora o TLD (com, net, br…): só os nomes antes dele contam.
  return labels.slice(0, -1).some((label) => DISPOSABLE_NAMES.has(label));
}
