export type AboutSocialPlatform = "github" | "linkedin" | "instagram" | "email";

export interface AboutSocialLink {
  id: AboutSocialPlatform;
  label: string;
  href: string;
}

export interface AboutInfoItem {
  label: string;
  value: string;
}

export interface AboutContent {
  greeting: string;
  nameLines: [string, string, string];
  fullName: string;
  cv: {
    label: string;
    href: string;
  };
  portraits: {
    intro: string;
    detail: string;
    introAlt: string;
    detailAlt: string;
  };
  intro: {
    heading: string;
    shortBio: string;
    socialLabel: string;
  };
  socials: AboutSocialLink[];
  detail: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    infoGrid: AboutInfoItem[];
  };
}

export const ABOUT_DATA: AboutContent = {
  greeting: "Hi, I'm",
  nameLines: ["Muhammad", "Zaidan", "Rahman"],
  fullName: "Muhammad Zaidan Rahman",
  cv: {
    label: "View CV",
    href: "/cv/CV_Muhammad_Zaidan_Rahman.html",
  },
  portraits: {
    intro: "/images/about-portrait-intro.png",
    detail: "/images/about-portrait-detail.png",
    introAlt: "Muhammad Zaidan Rahman holding a camera — editorial cut-out portrait",
    detailAlt: "Muhammad Zaidan Rahman — detailed editorial profile portrait",
  },
  intro: {
    heading: "About Me",
    shortBio:
      "Frontend developer & digital creator crafting interactive, cinematic, and high-performance web experiences.",
    socialLabel: "Find me on",
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/Muzaaja",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/muhammad-zaidan-rahman-upi",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://instagram.com/muzaaja",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:muhm.zaidan.rahman@gmail.com",
    },
  ],
  detail: {
    eyebrow: "ABOUT ME",
    headline: "Web & Software Developer.",
    paragraphs: [
      "Software Engineering student at Universitas Pendidikan Indonesia. I build web applications from interface design in Figma to frontend and backend implementation using Next.js, TypeScript, Laravel, and Python.",
    ],
    infoGrid: [
      {
        label: "Education",
        value: "UPI - Software Engineer",
      },
      {
        label: "Location",
        value: "Bandung, Indonesia",
      },
      {
        label: "Availability",
        value: "Open for Projects",
      },
    ],
  },
};
