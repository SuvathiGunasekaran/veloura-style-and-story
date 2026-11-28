import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/store";

const FREE_SHIPPING_THRESHOLD = 150;

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQuantity, removeFromCart, cartSubtotal, getProduct } =
    useStore();

  if (!cartOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={() => setCartOpen(false)}
        className="fixed inset-0 bg-espresso/40 backdrop-blur-[2px]"
      />

      <aside
        aria-label="Shopping Bag"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="font-serif text-2xl text-foreground">Your Bag</h2>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close bag"
            className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="bg-blush/50 px-6 py-2.5 text-center text-xs tracking-wide text-foreground">
          {remainingForFreeShipping === 0
            ? "You unlocked complimentary express shipping."
            : `Add $${remainingForFreeShipping} more for complimentary shipping.`}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-muted-foreground/60" />
              <p className="mt-4 font-serif text-xl text-foreground">Your bag is empty</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Explore our silk dresses, soft knits, and signature accessories.
              </p>
              <Link
                to="/shop"
                search={{ category: undefined, q: undefined }}
                onClick={() => setCartOpen(false)}
                className="mt-6 rounded-sm bg-primary px-6 py-2.5 text-xs font-medium tracking-widest text-primary-foreground uppercase transition-colors hover:bg-primary/90"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {cart.map((item) => {
                const product = getProduct(item.productId);
                if (!product) return null;
                return (
                  <li key={`${item.productId}-${item.size}`} className="flex gap-4 py-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      width={80}
                      height={100}
                      className="h-24 w-20 shrink-0 rounded-sm object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            to="/product/$slug"
                            params={{ slug: product.slug }}
                            onClick={() => setCartOpen(false)}
                            className="font-serif text-base leading-tight text-foreground hover:text-dusty-rose"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-muted-foreground">Size: {item.size}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.size)}
                          aria-label={`Remove ${product.name}`}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-sm border border-border">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.size, -1)}
                            aria-label="Decrease quantity"
                            className="px-2.5 py-1 text-foreground hover:bg-secondary"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-8 text-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.size, 1)}
                            aria-label="Increase quantity"
                            className="px-2.5 py-1 text-foreground hover:bg-secondary"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          ${product.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-border bg-card px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-serif text-xl font-medium text-foreground">${cartSubtotal}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Taxes and shipping calculated at checkout.
            </p>
            <Link
              to="/checkout"
              onClick={() => setCartOpen(false)}
              className="mt-4 block w-full rounded-sm bg-primary py-3 text-center text-xs font-medium tracking-widest text-primary-foreground uppercase transition-colors hover:bg-primary/90"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}