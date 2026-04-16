import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteInfo",
  title: "Site Info",
  type: "document",
  icon: () => "⚙️",
  description: "Manage the journalist bio, contact info, and social media links",
  fields: [
    defineField({
      name: "journalistName",
      title: "Journalist Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "bio",
      title: "Bio / About Text",
      type: "text",
      rows: 8,
      description:
        "The full bio shown in the About section. Use line breaks to separate paragraphs.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "photo",
      title: "Journalist Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: 'e.g. "Truth • Integrity • Zambia"',
    }),
    defineField({
      name: "channelUrl",
      title: "YouTube Channel URL",
      type: "url",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "e.g. Lusaka, Zambia",
    }),
    defineField({
      name: "socialLinks",
      title: "Social Media Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "platform",
              title: "Platform",
              type: "string",
              options: {
                list: [
                  { title: "YouTube", value: "YouTube" },
                  { title: "Facebook", value: "Facebook" },
                  { title: "Twitter / X", value: "Twitter / X" },
                  { title: "Instagram", value: "Instagram" },
                  { title: "TikTok", value: "TikTok" },
                  { title: "WhatsApp", value: "WhatsApp" },
                  { title: "LinkedIn", value: "LinkedIn" },
                  { title: "Telegram", value: "Telegram" },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (Rule) =>
                Rule.required().uri({
                  scheme: ["http", "https", "tel", "mailto"],
                }),
            }),
          ],
          preview: {
            select: { title: "platform", subtitle: "url" },
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: "journalistName" },
    prepare({ title }) {
      return { title: title || "Site Info", subtitle: "Site configuration" };
    },
  },
});
