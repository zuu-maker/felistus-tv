import { defineType, defineField } from "sanity";

export default defineType({
  name: "headline",
  title: "Breaking Headline",
  type: "document",
  icon: () => "📰",
  fields: [
    defineField({
      name: "text",
      title: "Headline Text",
      type: "string",
      description: "e.g. 'BREAKING: New infrastructure bill passes through parliament'",
      validation: (Rule) => Rule.required().max(150),
    }),
    defineField({
      name: "active",
      title: "Active?",
      type: "boolean",
      description: "Only active headlines appear on the ticker",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "text", subtitle: "active" },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: subtitle ? "Active" : "Inactive",
      };
    },
  },
});
