import { items } from "../../data/publications.json";
import { cards } from "../../data/research.json";

export const themes = cards;
export const publications = items
  .toSorted((a, b) => a.sortOrder - b.sortOrder)
  .map((item) => ({
    ...item,
    id: String(item.sortOrder).padStart(2, "0"),
    href: item.url
  }));

export type Publication = (typeof publications)[number];
