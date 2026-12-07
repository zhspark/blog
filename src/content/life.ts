import type { LocalizedText } from "./projects";

export type LifePost = {
  id: string;
  date: LocalizedText;
  text: LocalizedText;
  location?: LocalizedText;
  images: string[];
};

export const lifePosts: LifePost[] = [
  {
    id: "Nanjing",
    date: { zh: "2026年9月9日", en: "September 9, 2026" },
    text: {
      zh: "夜晚的南京玄武湖",
      en: "Xuanwu Lake of Nanjing ai night",
    },
    location: { zh: "南京", en: "Nanjing" },
    images: ["/images/nanjing.jpg"],
  },
  {
    id: "beihuigui",
    date: { zh: "2026年7月15日", en: "July 15, 2026" },
    text: {
      zh: "汕头的北回归线",
      en: "Tropic of Cancer in Shantou",
    },
    location: { zh: "汕头", en: "Weihai" },
    images: ["/images/beihuigui.jpg"],
  },
  {
    id: "wei hai",
    date: { zh: "2026年1月2日", en: "January 2, 2026" },
    text: {
      zh: "威海的布鲁威斯号",
      en: "The Broken Ship of Weihai",
    },
    location: { zh: "威海", en: "Weihai" },
    images: ["/images/weihai.jpg"],
  },
  {
    id: "New year",
    date: { zh: "2026年1月1日", en: "January 1, 2026" },
    text: {
      zh: "2026",
      en: "2026",
    },
    images: ["/images/2026.jpg"],
  },
];
