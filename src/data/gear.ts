import gearRaw from "./affiliate-products.json";
import type { CategorySlug } from "./site";

export interface GearVideo {
  videoId: string;
  title: string;
  channel: string;
  url: string;
  thumbnail: string;
  duration: string;
  durationSeconds: number;
  uploadDate: string;
  viewCount: number;
  verifiedVia: string;
}

export interface GearProduct {
  id: string;
  name: string;
  brand: string;
  category: CategorySlug;
  categoryName: string;
  price: string;
  priceNote: string;
  productUrl: string;
  affiliateUrl: string;
  affiliateProgramId: string;
  fallbackProgramIds: string[];
  takeaway: string;
  video: GearVideo;
}

export interface GearProgram {
  id: string;
  name: string;
  network: string;
  commission: string;
  cookie: string;
  signupUrl: string;
  source: string;
}

interface GearDataset {
  updated_at: string;
  link_policy: string;
  programs: GearProgram[];
  products: GearProduct[];
}

export const gearDataset = gearRaw as GearDataset;
export const gearProducts: GearProduct[] = gearDataset.products;

export function getGearForCategory(slug: CategorySlug): GearProduct[] {
  return gearProducts.filter((p) => p.category === slug);
}

/** Uses Walter's affiliate tracking URL when one has been added; otherwise the clean direct product page. */
export function gearHref(p: GearProduct): string {
  return p.affiliateUrl && p.affiliateUrl.trim() ? p.affiliateUrl.trim() : p.productUrl;
}

export function isAffiliateLink(p: GearProduct): boolean {
  return Boolean(p.affiliateUrl && p.affiliateUrl.trim());
}

export function toIsoDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  let out = "PT";
  if (h > 0) out += h + "H";
  if (m > 0) out += m + "M";
  out += s + "S";
  return out;
}
