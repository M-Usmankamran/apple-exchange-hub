import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { listingToProduct } from "@/lib/vendor-listing";
import { ProductCard } from "@/components/site/ProductCard";

export function VendorProductsGrid() {
  const q = useQuery({
    queryKey: ["vendor-products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("vendor_products")
        .select("id,vendor_id,vendor_name,title,category,model,storage,condition,city,price,stock,image_url")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .order("id")
        .limit(24);
      if (error) throw error;
      return data.map(listingToProduct);
    },
  });
  if (!q.data?.length) return null;
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-lg font-semibold">New from vendors</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {q.data.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
