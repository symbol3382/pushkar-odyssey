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
        colorField("page", "Page", "#122347", "Main page background."),
        colorField("pageDeep", "Page deep", "#0B1630", "Deeper navy used behind heroes and panels."),
        colorField("surface", "Surface", "#0F1930", "Raised panels, menus, and form fields."),
        colorField("gold", "Gold", "#F5C451", "Headings, icons, and highlights."),
        colorField("goldHover", "Gold hover", "#F7C548", "Light end of the gold button gradient."),
        colorField("cream", "Cream", "#FFFFFF", "Primary text on navy."),
        colorField("creamMuted", "Cream muted", "#D0D7E5", "Secondary text on navy."),
        colorField("sand", "Sand", "#E09F24", "Footer dunes and the deep end of gold buttons."),
        colorField("ink", "Ink", "#0B1630", "Text on gold buttons."),
        colorField("border", "Border", "#F7C548", "Gold rules and card outlines."),
        colorField("header", "Header", "#0B1630", "Top bar background."),
        colorField("footer", "Footer", "#0B1630", "Footer background."),
        fontField(
          "fontSans",
          "Sans font",
          "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
          "Navigation, buttons, and body text. A CSS font-family list.",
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
          "'Cormorant Garamond', 'Times New Roman', serif",
          "Italic hero line. A CSS font-family list.",
        ),
        defineField({
          name: "fontStylesheetUrl",
          title: "Font stylesheet URL",
          type: "url",
          description:
            "Optional https address for a font stylesheet, such as a Google Fonts CSS link. Leave empty to use the fonts already loaded by the website.",
          validation: (rule) => rule.uri({ scheme: ["https"] }),
        }),
        radiusField("radiusCard", "Card radius", "0.875rem", "Photo cards, panels, and fields."),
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
