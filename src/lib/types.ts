export interface Video {
  _id: string;
  title: string;
  slug?: { current: string };
  category: string;
  youtubeUrl: string;
  youtubeId: string;
  thumbnail?: any;
  duration?: string;
  description?: string;
  publishedAt: string;
  featured?: boolean;
}

export interface SocialLink {
  _key: string;
  platform: string;
  url: string;
}

export interface SiteInfo {
  _id: string;
  journalistName: string;
  bio: string;
  photo?: any;
  tagline?: string;
  channelUrl: string;
  email: string;
  location: string;
  socialLinks: SocialLink[];
}

export interface Headline {
  _id: string;
  text: string;
  category?: string;
  order: number;
}

export interface AllContent {
  videos: Video[];
  siteInfo: SiteInfo | null;
  headlines: Headline[];
}
