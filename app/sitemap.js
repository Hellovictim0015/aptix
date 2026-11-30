import { SITE_URL } from "@/lib/company";

// Public pages only. Admin and API routes are intentionally left out.
const PAGES = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about-us", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact-us", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.5, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.5, changeFrequency: "yearly" },
  { path: "/refund-policy", priority: 0.5, changeFrequency: "yearly" },
  { path: "/shipping-policy", priority: 0.4, changeFrequency: "yearly" },
  { path: "/delete-account", priority: 0.4, changeFrequency: "yearly" },
  { path: "/policies", priority: 0.4, changeFrequency: "yearly" },
];

export default function sitemap() {
  const lastModified = new Date();
  return PAGES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
