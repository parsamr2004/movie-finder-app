import { Film, Home, Search, Tv, type LucideIcon } from "lucide-react";

export interface nav {
  label: string;
  href: string; 
  icon: LucideIcon;
}

export const navigation: nav[] = [
  {
    label: "TV Shows",
    href: "tv",
    icon: Tv,
  },
  {
    label: "Movies",
    href: "/explore",
    icon: Film,
  },
];

export const mobileNavigation: nav[] = [
  {
    label: "Home",
    href: "/",
    icon: Home,
  },
  ...navigation,
  {
    label: "Search", 
    href: "/search",
    icon: Search
  }
];
