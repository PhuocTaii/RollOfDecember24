export const ORNAMENTS = ["star", "tree", "gift", "camera", "tomato", "candy"] as const;
export type OrnamentType = (typeof ORNAMENTS)[number];

export type Frame = {
  id: string;
  order: number;
  label: string;
  thumbnail?: string;
  wish: { title: string; content: string };
  memory: {
    image?: string;
    caption?: string;
    description?: string;
    dateLabel?: string;
  };
  ornament?: OrnamentType;
};

export type BirthdayContent = {
  recipient: { name: string; nickname: string; birthday?: string };
  site: {
    title: string;
    tagline: string;
    opening: { eyebrow: string; heading: string; cta: string };
  };
  filmRoll: { title: string; frames: Frame[]; tomatoHint: string; tomatoMessage: string };
  finalScene: {
    frameLabel: string;
    revealCta: string;
    letterCta: string;
    image?: string;
    title: string;
    paragraphs: string[];
    signOff?: string;
    birthdayWish?: string;
    closingHeadline: string;
    closingEmphasis: string;
    footer?: string;
  };
};
