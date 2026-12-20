import { writable, derived } from "svelte/store";
import en from "./en.json";
import ms from "./ms.json";

const dict = { en, ms };
const hasWindow = typeof window !== "undefined";

function initialLang() {
  if (!hasWindow) return "en";
  try {
    const saved = localStorage.getItem("lang");
    if (saved && dict[saved]) return saved;
  } catch (e) {}
  return navigator.language?.toLowerCase().startsWith("ms") ? "ms" : "en";
}

export const lang = writable(initialLang());

lang.subscribe((v) => {
  if (!hasWindow) return;
  document.documentElement.lang = v;
  try {
    localStorage.setItem("lang", v);
  } catch (e) {}
});

// Guna: {$t("key")}  -> fallback ke English, lepas tu ke nama key
export const t = derived(lang, ($lang) => (key) =>
  dict[$lang]?.[key] ?? dict.en[key] ?? key
);

export const toggleLang = () =>
  lang.update((l) => (l === "en" ? "ms" : "en"));
