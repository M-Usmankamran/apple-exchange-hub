import { supabase } from "@/integrations/supabase/client";
import type { Condition, Product } from "@/lib/marketplace-data";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** Vendor listings are saved with a database id; sample products use short ids. */
export const isVendorListingId = (id: string) => UUID_RE.test(id);

export type VendorListingRow = {
  id: string;
  vendor_id: string;
  vendor_name: string;
  title: string;
  category: string;
  model: string | null;
  storage: string | null;
  condition: string;
  city: string;
  price: number;
  stock: number;
  image_url: string | null;
  image_urls?: string[] | null;
  description?: string | null;
};

/** Turns a saved vendor listing into the same shape the sample products use. */
export function listingToProduct(row: VendorListingRow): Product {
  const images = [...(row.image_urls ?? [])].filter(Boolean);
  if (images.length === 0 && row.image_url) images.push(row.image_url);
  return {
    id: row.id,
    name: row.title,
    category: row.category,
    model: row.model ?? row.title,
    storage: row.storage ?? "",
    color: "",
    condition: row.condition as Condition,
    price: Number(row.price),
    vendorId: row.vendor_id,
    vendorName: row.vendor_name,
    live: true,
    city: row.city,
    distanceKm: 0,
    rating: 0,
    reviews: 0,
    stock: row.stock,
    pta: false,
    images,
    highlights: [
      "Sold by an approved vendor",
      "Inspect at the store before paying",
      "Pay online or on collection",
      `Ships from ${row.city}`,
    ],
    description: row.description ?? "",
  };
}

export async function fetchVendorListing(id: string): Promise<Product | null> {
  if (!isVendorListingId(id)) return null;
  const { data, error } = await supabase
    .from("vendor_products")
    .select(
      "id,vendor_id,vendor_name,title,category,model,storage,condition,city,price,stock,image_url,image_urls,description",
    )
    .eq("id", id)
    .eq("status", "active")
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? listingToProduct(data) : null;
}
