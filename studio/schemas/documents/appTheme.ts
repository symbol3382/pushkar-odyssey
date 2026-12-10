import { defineField, defineType } from "sanity";

const lengthPattern = /^(?:\d+|\d*\.\d+)(?:px|rem|em|%)$/;

const colorField = (name: string, title: string, hex: string, description: string) =>
  defineField({
    name,
    title,
    type: "color",
    description,
    initialValue: { hex },
    options: { disableAlpha: true },
  });

const fontField = (name: string, title: string, initialValue: string, description: string) =>
  defineField({
    name,
    title,
    type: "string",
    description,
    initialValue,
    validation: (rule) =>
      rule.custom((value: string | undefined) => {
        if (!value?.trim()) return true;
        if (/[;{}<>]/.test(value)) return "Use a font family list, without CSS rules";
        return true;
      }),
  });

const radiusField = (name: string, title: string, initialValue: string, description: string) =>
  defineField({
    name,
    title,
    type: "string",
    description,
    initialValue,
    validation: (rule) =>
      rule.custom((value: string | undefined) => {
        if (!value?.trim()) return true;
        if (!lengthPattern.test(value.trim())) return "Use a length such as 1.25rem or 999px";
        return true;
      }),
  });

export const appTheme = defineType({
  name: "appTheme",
  title: "Values",
  type: "document",
  description:
    "Colors, fonts, and corner radii for the public website. Empty fields keep the built-in dusk and gold theme. Publish to update the live site.",
  fields: [
    defineField({
      name: "values",
      title: "Values",
      type: "object",
      fields: [
        colorField("page", "Page", "#071433", "Main page background."),
        colorField("pageDeep", "Page deep", "#050e24", "Deeper navy used behind heroes and panels."),
        colorField("surface", "Surface", "#102456", "Raised panels, menus, and form fields."),
        colorField("gold", "Gold", "#e0b15a", "Buttons, rules, and highlights."),
        colorField("goldHover", "Gold hover", "#f0c96a", "Gold buttons and links while hovered."),
        colorField("cream", "Cream", "#fff8ee", "Primary text on navy."),
        colorField("creamMuted", "Cream muted", "#e7d7c3", "Secondary text on navy."),
        colorField("sand", "Sand", "#e8c98a", "Footer dunes and warm accents."),
        colorField("ink", "Ink", "#1a1208", "Text on gold buttons."),
        colorField("border", "Border", "#c9a15a", "Gold rules and card outlines."),
        colorField("header", "Header", "#071433", "Top bar background."),
        colorField("footer", "Footer", "#050e24", "Footer background."),
        fontField(
          "fontSans",
          "Sans font",
          "'Google Sans', ui-sans-serif, system-ui, sans-serif",
          "Body text. A CSS font-family list.",
        ),
        fontField(
          "fontDisplay",
          "Display font",
          "'Cormorant Garamond', 'Times New Roman', serif",
          "Headlines. A CSS font-family list.",
        ),
        fontField(
          "fontScript",
          "Script font",
          "'Great Vibes', cursive",
          "Hero script line. A CSS font-family list.",
        ),
        defineField({
          name: "fontStylesheetUrl",
          title: "Font stylesheet URL",
          type: "url",
          description:
            "Optional https address for a font stylesheet, such as a Google Fonts CSS link. Leave empty to use the fonts already loaded by the website.",
          validation: (rule) => rule.uri({ scheme: ["https"] }),
        }),
        radiusField("radiusCard", "Card radius", "1.25rem", "Photo cards, panels, and fields."),
        radiusField("radiusButton", "Button radius", "999px", "Buttons."),
        radiusField("radiusPill", "Pill radius", "999px", "Navigation pills and round controls."),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Values" };
    },
  },
});
