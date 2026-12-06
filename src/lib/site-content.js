import fs from "node:fs";
import path from "node:path";
import source from "@/data/source-content.json";

export const SOURCE_PAGES = source.pages || [];
export const HOTEL_DEFINITIONS = [
  { slug: "the-victoria-falls-hotel", name: "The Victoria Falls Hotel", place: "Victoria Falls", hi: "183", brand: "Heritage hotel" },
  { slug: "elephant-hills-resort", name: "Elephant Hills Resort", place: "Victoria Falls", hi: "110", brand: "Resort & conference" },
  { slug: "hwange-safari-lodge", name: "Hwange Safari Lodge", place: "Hwange", hi: "106", brand: "Safari lodge" },
  { slug: "troutbeck-resort", name: "Troutbeck Resort", place: "Nyanga", hi: "111", brand: "Highlands retreat" },
  { slug: "holiday-inn-harare", name: "Holiday Inn Harare", place: "Harare", hi: "1912", brand: "IHG hotel" },
  { slug: "holiday-inn-mutare", name: "Holiday Inn Mutare", place: "Mutare", hi: "113", brand: "IHG hotel" },
  { slug: "holiday-inn-bulawayo", name: "Holiday Inn Bulawayo", place: "Bulawayo", hi: "112", brand: "IHG hotel" }
];

export function findPage(url) {
  return SOURCE_PAGES.find((p) => p.url === url || p.url === url.replace(/\/$/, "") || p.url === url + "/");
}
export function getHotel(slug) {
  const def = HOTEL_DEFINITIONS.find((h) => h.slug === slug);
  if (!def) return null;
  const page = findPage(`https://africansun.com/hotels/${slug}/`);
  if (!page) return null;
  const rooms = SOURCE_PAGES.filter((p) => {
    if (!p.url.includes("/room/?")) return false;
    try { return new URL(p.url).searchParams.get("hi") === def.hi; } catch { return false; }
  });
  return { ...def, page, rooms };
}
export function getPageImage(page, index = 0) {
  const isPhoto = (url) => {
    const raw = url.split("?")[0].split("/").pop() || "";
    let filename = raw;
    try { filename = decodeURIComponent(raw); } catch {}
    return url.includes("africansun.com/wp-content/uploads/") &&
      !/logo|favicon|icon|pixel|thumb|-[0-9]{2,4}x[0-9]{2,4}|(?:^|[-_])1[.]png$/i.test(filename);
  };
  const images = (page?.image_links || []).filter(isPhoto);
  if (images[index] || images[0]) return images[index] || images[0];
  const home = SOURCE_PAGES.find((p) => p.url === "https://africansun.com/");
  const fallback = (home?.image_links || []).find(isPhoto);
  return fallback || "";
}
let assetLookup;
function getAssetLookup() {
  if (assetLookup) return assetLookup;
  assetLookup = new Map();
  const imageManifestPath = path.join(process.cwd(), "public", "assets", "original", "manifest.json");
  const imageKitOriginals = "https://ik.imagekit.io/mkhize/African%20Sun%20Assets/original/";
  try {
    if (fs.existsSync(imageManifestPath)) {
      const manifest = JSON.parse(fs.readFileSync(imageManifestPath, "utf8"));
      for (const item of manifest) {
        if (!item.url || !item.file) continue;
        const filename = path.basename(item.file);
        assetLookup.set(item.url, imageKitOriginals + encodeURIComponent(filename));
      }
    }
  } catch {}

  const documentsManifestPath = path.join(process.cwd(), "public", "documents", "manifest.json");
  try {
    if (fs.existsSync(documentsManifestPath)) {
      const manifest = JSON.parse(fs.readFileSync(documentsManifestPath, "utf8"));
      for (const item of manifest) if (item.url) assetLookup.set(item.url, item.url);
    }
  } catch {}
  return assetLookup;
}
export function getAssetSrc(url) {
  if (!url) return "";
  return getAssetLookup().get(url) || url;
}
export function getNewsPages() {
  return SOURCE_PAGES.filter((p) => /^https:\/\/africansun\.com\/20\d\d\/\d\d\/\d\d\//.test(p.url));
}
export function getRoomSlug(page) {
  try {
    const u = new URL(page.url);
    return `${u.searchParams.get("hi")}-${u.searchParams.get("no")}`;
  } catch { return ""; }
}
export function getRoomPage(slug) {
  return SOURCE_PAGES.find((p) => p.url.includes("/room/?") && getRoomSlug(p) === slug);
}
export function getHotelByRoomSlug(slug) {
  const page = getRoomPage(slug);
  if (!page) return null;
  const hi = new URL(page.url).searchParams.get("hi");
  return HOTEL_DEFINITIONS.find((h) => h.hi === hi) || null;
}
export function getEditorialPage(slug) {
  const map = {
    "about-us": "about-us", "our-story": "about-us",
    "csr": "csr", "sustainability": "csr",
    "investor-relations": "investor-relations", "news": "news",
    "offers": "offers", "contact-us": "contact-us", "contact": "contact-us",
    "terms-of-use": "terms-of-use", "privacy-policy": "privacy-policy"
  };
  const key = map[slug];
  return key ? findPage(`https://africansun.com/${key}/`) : null;
}
export function getSocialLinks() {
  return [
    ["Instagram", "https://www.instagram.com/africansunhotels/"],
    ["Facebook", "https://www.facebook.com/AfricanSunHotels/?fref=ts"],
    ["LinkedIn", "https://www.linkedin.com/company/african-sun-hotels"],
    ["YouTube", "https://www.youtube.com/channel/UC7pQvxpTBHbgWzFSdmYKrSg"],
    ["X", "https://twitter.com/African_Sun"]
  ];
}
