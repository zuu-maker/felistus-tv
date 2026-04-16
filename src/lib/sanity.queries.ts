import { groq } from "next-sanity";

// ─── Combined: fetch everything in one call ───
export const allContentQuery = groq`{
  "videos": *[_type == "video"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    category,
    youtubeUrl,
    youtubeId,
    thumbnail,
    duration,
    description,
    publishedAt,
    featured
  },
  "siteInfo": *[_type == "siteInfo"][0] {
    _id,
    journalistName,
    bio,
    photo,
    tagline,
    channelUrl,
    email,
    location,
    socialLinks[] {
      platform,
      url,
      _key
    }
  },
  "headlines": *[_type == "headline" && active == true] | order(order asc) {
    _id,
    text,
    category,
    order
  }
}`;
