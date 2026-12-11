import { defineArrayMember, defineField, defineType } from "sanity";
import { plainField } from "../../components/plainField";
import { languages } from "../languages";

function localeFields(kind: "string" | "text") {
  return languages.map((language) =>
    defineField({
      name: language.id,
      type: kind,
      components: { field: plainField },
    }),
  );
}

export const localeString = defineType({
  name: "localeString",
  title: "Text",
  type: "object",
  fields: localeFields("string"),
});

export const localeText = defineType({
  name: "localeText",
  title: "Text",
  type: "object",
  fields: localeFields("text"),
});

export const localeBlockContent = defineType({
  name: "localeBlockContent",
  title: "Rich text",
  type: "object",
  fields: languages.map((language) =>
    defineField({
      name: language.id,
      type: "array",
      components: { field: plainField },
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Subheading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  defineField({
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (rule) =>
                      rule.uri({ scheme: ["http", "https", "mailto", "tel"] }),
                  }),
                ],
              },
            ],
          },
        }),
      ],
    }),
  ),
});
