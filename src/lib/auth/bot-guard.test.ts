import { describe, expect, it } from "vitest";
import { checkBotSignals, isDisposableEmail, MIN_FILL_MS } from "./bot-guard";

describe("checkBotSignals", () => {
  it("aceita humano: honeypot vazio e tempo suficiente", () => {
    expect(checkBotSignals("", String(MIN_FILL_MS + 500))).toEqual({ bot: false });
  });
  it("barra honeypot preenchido", () => {
    expect(checkBotSignals("http://spam.example", "9000")).toEqual({ bot: true, reason: "honeypot" });
  });
  it("barra envio sem tempo (robô sem JS)", () => {
    expect(checkBotSignals("", undefined)).toEqual({ bot: true, reason: "no_timing" });
    expect(checkBotSignals("", "")).toEqual({ bot: true, reason: "no_timing" });
    expect(checkBotSignals("", "abc")).toEqual({ bot: true, reason: "no_timing" });
  });
  it("barra envio rápido demais", () => {
    expect(checkBotSignals("", "800")).toEqual({ bot: true, reason: "too_fast" });
  });
});

describe("isDisposableEmail", () => {
  it("barra euploading em qualquer TLD ou subdomínio", () => {
    expect(isDisposableEmail("bruno@euploading.com")).toBe(true);
    expect(isDisposableEmail("Bruno@EUPLOADING.net")).toBe(true);
    expect(isDisposableEmail("x@mx.euploading.org")).toBe(true);
  });
  it("barra provedores temporários conhecidos", () => {
    expect(isDisposableEmail("a@mailinator.com")).toBe(true);
    expect(isDisposableEmail("a@yopmail.fr")).toBe(true);
    expect(isDisposableEmail("a@mail.tm")).toBe(true);
  });
  it("aceita provedores reais", () => {
    for (const email of ["ana@gmail.com", "ana@outlook.com.br", "ana@uol.com.br", "ana@icloud.com", "ana@empresa.com.br"]) {
      expect(isDisposableEmail(email)).toBe(false);
    }
  });
});
