import type { Metadata } from "next";
import { siteConfig } from "./data";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${siteConfig.name}`, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description },
  };
}
