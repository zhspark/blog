import type { LocalizedText } from "./projects";

export type LifePost = {
  id: string;
  date: LocalizedText;
  text: LocalizedText;
  location?: LocalizedText;
  images: string[];
};

export const lifePosts: LifePost[] = [
  // {
  //   id: "sunny-afternoon",
  //   date: { zh: "2026年3月8日", en: "March 8, 2026" },
  //   text: {
  //     zh: "午后的阳光刚刚好。泡一杯咖啡，整理最近的想法，也给忙碌的生活留一点空白。",
  //     en: "The afternoon light was just right. Coffee, a few notes, and some much-needed space in a busy week.",
  //   },
  //   location: { zh: "窗边", en: "By the window" },
  //   images: ["/images/life-sunny-desk.png"],
  // },
  // {
  //   id: "color-walk",
  //   date: { zh: "2026年2月21日", en: "February 21, 2026" },
  //   text: {
  //     zh: "散步时遇到一组很有趣的颜色和光影。生活里的灵感，往往藏在不经意的瞬间。",
  //     en: "Found a lovely mix of color and light on a walk. Inspiration often hides in the moments we almost miss.",
  //   },
  //   location: { zh: "城市漫步", en: "City walk" },
  //   images: ["/images/project-sun.png"],
  // },
  // {
  //   id: "visual-notes",
  //   date: { zh: "2026年1月30日", en: "January 30, 2026" },
  //   text: {
  //     zh: "最近的一页视觉笔记。把复杂的事情画下来之后，思路也会慢慢变得清楚。",
  //     en: "A page from my recent visual notes. Drawing complex ideas often helps the thinking become clearer.",
  //   },
  //   images: ["/images/paper-grid.svg"],
  // },
];
