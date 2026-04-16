"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

export default defineConfig({
  name: "felistus-tv-studio",
  title: "Felistus TV CMS",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // Site Info — singleton (bio, contact, socials)
            S.listItem()
              .title("Site Info & Contact")
              .icon(() => "⚙️")
              .child(
                S.document()
                  .schemaType("siteInfo")
                  .documentId("siteInfo")
                  .title("Site Info & Contact")
              ),
            S.divider(),
            // Videos
            S.documentTypeListItem("video").title("Videos").icon(() => "📺"),
            // Headlines
            S.documentTypeListItem("headline")
              .title("Breaking Headlines")
              .icon(() => "📢"),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
