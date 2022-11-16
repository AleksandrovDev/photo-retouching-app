import { getCategories } from "../photos/zippedPhotos/parsedPhotos";

export type MenuItem = {
  name: string;
  href: string;
}

export const pages: MenuItem[] = [
  { name: 'About Me', href: '/about' },
  { name: 'Contacts', href: '/contacts' },
  { name: 'Blog', href: '/blog' },
  { name: 'Portfolio', href: '/portfolio' },
];

export const logoName: string = 'ALEKSANDROVA RETOUCH';

export const categories = getCategories(5);