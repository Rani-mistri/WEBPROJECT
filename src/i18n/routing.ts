
import { defineRouting } from "next-intl/routing";

// Define supported locales
export const locales = ["en", "tr"] as const;

export type Locale = (typeof locales)[number];

// Set default to English
export const defaultLocale: Locale = "en"; 

export const routing = defineRouting({
  locales: ["en", "tr"],
  defaultLocale: "en", // Correctly sets default to English
  // Optional: hides /en/ for the default locale
  localePrefix: "as-needed" 
});
