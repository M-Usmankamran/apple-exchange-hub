import { useRequireAuth } from "@/components/site/AuthGate";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { startCheckout } from "@/lib/payments.functions";
import { useState } from "react";
import { CreditCard, Lock, Store } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/marketplace-data";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Secure Checkout — AppleHub" },
      {
        name: "description",
        content:
          "Pay online through an encrypted gateway or reserve your order and pay at the vendor's store on collection.",
      },
      { property: "og:title", content: "Secure checkout on AppleHub" },
      {
        property: "og:description",
        content: "Encrypted online payment or in-store payment on collection.",
      },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const requireAuth = useRequireAuth();
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const checkout = useServerFn(startCheckout);
  const [method, setMethod] = useState<"online" | "store">("online");
  const [agreed, setAgreed] = useState(false);

  const place = useMutation({
    mutationFn: (form: { name: string; phone: string; email: string; address: string }) =>
      checkout({
        data: {
          method,
          ...form,
          items: items.map((i) => ({
            id: i.id,
            name: i.name,
            price: i.price,
            qty: i.qty,
            // Uploaded photos are too large to copy onto the order.
            ...(i.image && !i.image.startsWith("data:") && i.image.length <= 2048
              ? { image: i.image }
              : {}),
          })),
        },
      }),
    onSuccess: (result) => {
      clear();
      if (result.kind === "redirect") {
        const form = document.createElement("form");
        form.method = "POST";
        form.action = result.postUrl;
        for (const [key, value] of Object.entries(result.fields)) {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = value;
          form.appendChild(input);
        }
        document.body.appendChild(form);
        form.submit();
        return;
      }
      if (result.kind === "unavailable") toast.error(result.reason);
      else toast.success("Order reserved");
      void navigate({ to: "/order/$id", params: { id: result.orderId } });
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not place the order"),
  });

  if (items.length === 0 && !place.isSuccess) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Nothing to check out</h1>
        <Button asChild className="mt-6">
          <Link to="/shop">Shop now</Link>
        </Button>
      </div>
    );
  }

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!requireAuth("Please sign in to place your order.")) return;
    if (!agreed) {
      toast.error("Please accept the Terms & Conditions to continue");
      return;
    }
    const fd = new FormData(e.currentTarget);
    const field = (k: string) => String(fd.get(k) ?? "").trim();
    place.mutate({
      name: field("name"),
      phone: field("phone"),
      email: field("email"),
      address: field("address"),
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">Checkout</h1>

      <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <section className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="font-semibold">Contact & delivery</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" required maxLength={100} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="phone">Mobile number</Label>
                <Input
                  id="phone" name="phone"
                  required
                  inputMode="numeric"
                  pattern="\d{11}"
                  placeholder="03001234567"
                  maxLength={11}
                  onInput={(e) => {
                    const el = e.currentTarget;
                    el.value = el.value.replace(/\D/g, "").slice(0, 11);
                  }}
                  className="mt-1.5"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required maxLength={255} className="mt-1.5" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address">Delivery address</Label>
                <Textarea id="address" name="address" required maxLength={300} className="mt-1.5" />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="font-semibold">Payment method</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMethod("online")}
                className={`rounded-2xl border p-4 text-left transition-colors ${method === "online" ? "border-primary bg-accent" : "hover:bg-secondary"}`}
              >
                <CreditCard className="size-5 text-primary" />
                <p className="mt-2 text-sm font-medium">Pay online</p>
                <p className="text-xs text-muted-foreground">
                  Encrypted card or wallet payment.
                </p>
              </button>
              <button
                type="button"
                onClick={() => setMethod("store")}
                className={`rounded-2xl border p-4 text-left transition-colors ${method === "store" ? "border-primary bg-accent" : "hover:bg-secondary"}`}
              >
                <Store className="size-5 text-primary" />
                <p className="mt-2 text-sm font-medium">Pay at store</p>
                <p className="text-xs text-muted-foreground">
                  Inspect, pay and collect at the vendor&rsquo;s shop.
                </p>
              </button>
            </div>

            {method === "online" ? (
              <p className="mt-5 text-sm text-muted-foreground">
                You&rsquo;ll be taken to JazzCash&rsquo;s secure page to pay. We never see or
                store your card or wallet details. Check the vendor and order details before
                paying — see the Terms &amp; Conditions for the online payment disclaimer.
              </p>
            ) : (
              <p className="mt-5 text-sm text-muted-foreground">
                Your order will be reserved for 48 hours. Visit the vendor&rsquo;s store,
                inspect the product, then pay and collect.
              </p>
            )}
          </section>

          <label className="flex items-start gap-3 text-sm">
            <Checkbox
              checked={agreed}
              onCheckedChange={(v) => setAgreed(v === true)}
              className="mt-0.5"
            />
            <span>
              I have read, understood, and agree to the{" "}
              <Link to="/terms" className="font-medium text-primary">
                Terms &amp; Conditions
              </Link>
              .
            </span>
          </label>
        </div>

        <aside className="h-fit rounded-2xl border bg-card p-6 shadow-soft">
          <h2 className="font-semibold">Summary</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3">
                <span className="text-muted-foreground">
                  {i.qty} × {i.name}
                </span>
                <span>{formatPrice(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t pt-3 text-base font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Button type="submit" size="lg" className="mt-6 w-full" disabled={place.isPending}>
            <Lock className="size-4" />
            {place.isPending ? "Placing order…" : method === "online" ? "Pay securely" : "Reserve order"}
          </Button>
        </aside>
      </form>
    </div>
  );
}
