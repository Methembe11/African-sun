import { HOTEL_DEFINITIONS, getNewsPages, SOURCE_PAGES, getRoomSlug } from "@/lib/site-content";

const base = "https://africansun.com";
const editorial = ["about-us","csr","investor-relations","news","offers","contact-us","terms-of-use","privacy-policy","venues","directors","invdocs"];

export default function sitemap() {
  const urls = [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...editorial.map((slug) => ({ url: `${base}/${slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 })),
    ...HOTEL_DEFINITIONS.map((hotel) => ({ url: `${base}/hotels/${hotel.slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 })),
    ...getNewsPages().map((page) => ({ url: `${base}/news/${new URL(page.url).pathname.split("/").filter(Boolean).at(-1)}`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 })),
    ...SOURCE_PAGES.filter((page) => page.url.includes("/room/?")).map((page) => ({ url: `${base}/rooms/${getRoomSlug(page)}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 })),
    ...SOURCE_PAGES.filter((page) => /\/(venues|directors|invdocs|offers)\/[^/]+\/$/.test(new URL(page.url).pathname)).map((page) => ({ url: `${base}${new URL(page.url).pathname}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 }))
  ];
  return urls;
}
