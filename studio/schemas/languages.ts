export const languages = [{ id: "en" }] as const;

export type LanguageId = (typeof languages)[number]["id"];
