import { es, enUS } from "date-fns/locale";
import type { Locale } from "date-fns";

export type SupportedLocale = "en" | "es";

export interface DatePickerLocale {
  placeholder: string;
  hint: string;
  pickDate: string;
  dateFnsLocale: Locale;
}

export const locales: Record<SupportedLocale, DatePickerLocale> = {
  en: {
    placeholder: "Try 'next friday' or 'in 2 weeks'",
    hint: "Press Enter to confirm",
    pickDate: "Pick a date",
    dateFnsLocale: enUS,
  },
  es: {
    placeholder: "Prueba 'próximo viernes' o 'en 2 semanas'",
    hint: "Pulsa Enter para confirmar",
    pickDate: "Elige una fecha",
    dateFnsLocale: es,
  },
};
