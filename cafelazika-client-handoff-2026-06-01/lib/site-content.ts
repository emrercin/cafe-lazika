import siteContent from "@/content/site.json";

export type NavItem = {
  label: string;
  href: string;
};

export type SiteStat = {
  label: string;
  value: string;
};

export type FranchiseBlock = {
  title: string;
  description: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export const content = siteContent;
