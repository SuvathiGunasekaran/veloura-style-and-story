import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/context/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Veloura" },
      { name: "description", content: "Complete your Veloura boutique order." },
      { property: "og:title", content: "Checkout — Veloura" },
      { property: "og:description", content: "Complete your Veloura boutique order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, getProduct } = useStore();
  const [placed, setPlaced] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  const shipping = cartSubtotal >= 150 || cartSubtotal === 0 ? 0 : 15;
  const total = cartSubtotal + shipping;

  const handleOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes("@") || !address.trim() || !city.trim()) {
      toast.error("Please fill in your shipping details.");
      return;
    }
    clearCart();
    setPlaced(true);
    toast.success("Order confirmed!");
  };

  if (placed) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-dusty-rose" />
        <h1 className="mt-5 font-serif text-4xl text-foreground">Thank You for Your Order</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Your Veloura preview order has been recorded in this browser. No real payment was charged.
        </p>
        <Link
          to="/shop"
          search={{ category: undefined, q: undefined }}
          className="mt-8 inline-block rounded-sm bg-primary px-8 py-3 text-xs font-medium tracking-[0.2em] text-primary-foreground uppercase"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="font-serif text-4xl text-foreground">Your Bag is Empty</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Add your favorite pieces before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          search={{ category: undefined, q: undefined }}
          className="mt-8 inline-block rounded-sm bg-primary px-8 py-3 text-xs font-medium tracking-[0.2em] text-primary-foreground uppercase"
        >
          Browse Boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-foreground sm:text-5xl">Checkout</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleOrder}
          className="space-y-5 rounded-sm border border-border bg-card p-8 lg:col-span-7"
        >
          <h2 className="font-serif text-2xl text-foreground">Shipping Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
            />
          </div>
          <input
            type="text"
            required
            placeholder="Street Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
          />
          <input
            type="text"
            required
            placeholder="City & Postal Code"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
          />

          <button
            type="submit"
            className="w-full rounded-sm bg-primary py-3.5 text-xs font-medium tracking-[0.2em] text-primary-foreground uppercase hover:bg-primary/90"
          >
            Place Order · ${total}
          </button>
        </form>

        <aside className="rounded-sm border border-border bg-secondary/40 p-8 lg:col-span-5">
          <h2 className="font-serif text-2xl text-foreground">Order Summary</h2>
          <ul className="mt-6 divide-y divide-border">
            {cart.map((item) => {
              const product = getProduct(item.productId);
              if (!product) return null;
              return (
                <li key={`${item.productId}-${item.size}`} className="flex justify-between py-3 text-sm">
                  <span>
                    {product.name} ({item.size}) × {item.quantity}
                  </span>
                  <span className="font-medium">${product.price * item.quantity}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>${cartSubtotal}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Complimentary" : `$${shipping}`}</span>
            </div>
            <div className="flex justify-between pt-2 font-serif text-xl text-foreground">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}