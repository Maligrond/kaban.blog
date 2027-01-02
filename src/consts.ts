import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "Блог Кабана",
  DESCRIPTION: "Личный блог Кабана: жизнь между Германией и Италией, поездки, книги, игры и фильмы.",
  EMAIL: "",
  NUM_POSTS_ON_HOMEPAGE: 5,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Главная",
  DESCRIPTION: "Личный блог Кабана: жизнь между Германией и Италией, поездки по городам мира, книги, игры и фильмы.",
};

export const BLOG: Metadata = {
  TITLE: "Блог",
  DESCRIPTION: "Статьи и короткие заметки Кабана о жизни, Италии, языках и поездках.",
};

export const PROJECTS: Metadata = {
  TITLE: "Проекты",
  DESCRIPTION:
    "Мои проекты и эксперименты.",
};

export const SOCIALS: Socials = [
  {
    NAME: "X",
    HREF: "https://x.com/lehakaban322",
  },
];
