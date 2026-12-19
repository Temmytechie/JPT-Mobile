export type CategoryId = "phone" | "esim" | "social" | "marketplace";

export type ServiceCategory = {
  id: CategoryId;
  title: string;
  eyebrow: string;
  description: string;
  symbol: string;
  tint: string;
  services: { name: string; description: string }[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "phone",
    title: "SMS & numbers",
    eyebrow: "PHONE SERVICES",
    description: "Get verification codes or keep a number for longer.",
    symbol: "01",
    tint: "#FFF1E7",
    services: [
      {
        name: "Receive SMS",
        description: "One-time numbers for account verification.",
      },
      {
        name: "Rent a number",
        description: "Keep a dedicated number for days or weeks.",
      },
    ],
  },
  {
    id: "esim",
    title: "eSIM & mobile data",
    eyebrow: "TRAVEL CONNECTIVITY",
    description: "Explore data plans and manage your eSIM profiles.",
    symbol: "02",
    tint: "#E9F5F1",
    services: [
      {
        name: "eSIM plans",
        description: "Local and regional data plans for your next trip.",
      },
      {
        name: "My eSIM",
        description: "View your profiles, usage, and installation details.",
      },
    ],
  },
  {
    id: "social",
    title: "Social media services",
    eyebrow: "SOCIAL GROWTH",
    description: "Browse services grouped by the platform they support.",
    symbol: "03",
    tint: "#EEF1FF",
    services: [
      {
        name: "Instagram",
        description: "Followers, likes, views, and profile services.",
      },
      {
        name: "TikTok",
        description: "Views, likes, followers, and engagement services.",
      },
      {
        name: "YouTube",
        description: "Views, subscribers, likes, and watch-time services.",
      },
      {
        name: "Facebook",
        description: "Page, post, and profile engagement services.",
      },
      {
        name: "X · Telegram · Spotify · Twitch",
        description: "Explore services for more supported platforms.",
      },
    ],
  },
  {
    id: "marketplace",
    title: "Marketplace extras",
    eyebrow: "DIGITAL TOOLS",
    description: "Useful add-ons, organized separately from core services.",
    symbol: "04",
    tint: "#F3EEFF",
    services: [
      {
        name: "SOCKS5 proxies",
        description: "Browse available proxy options and locations.",
      },
      {
        name: "Digital add-ons",
        description: "Discover other account and social media tools.",
      },
    ],
  },
];
