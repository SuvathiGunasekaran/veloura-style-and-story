import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, type CategoryName } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/store";

interface ShopSearch {
  category?: CategoryName | undefined;
  q?: string | undefined;
  wishlist?: boolean | undefined;
}

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => ({
    category: typeof search["category"] === "string" ? (search["category"] as CategoryName) : undefined,
    q: typeof search["q"] === "string" ? search["q"] : undefined,
    wishlist: search["wishlist"] === true || search["wishlist"] === "true" ? true : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop Collection — Veloura" },
      {
        name: "description",
        content: "Browse Veloura's dresses, tops, bottoms, bags, footwear, and accessories.",
      },
      { property: "og:title", content: "Shop Collection — Veloura" },
      {
        property: "og:description",
        content: "Browse Veloura's dresses, tops, bottoms, bags, footwear, and accessories.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { category, q, wishlist: onlyWishlist } = Route.useSearch();
  const { wishlist } = useStore();
  const navigate = useNavigate();

  const setFilter = (next: Partial<ShopSearch>) => {
    void navigate({
      to: "/shop",
      search: {
        category: "category" in next ? next.category : category,
        q: "q" in next ? next.q : q,
        wishlist: "wishlist" in next ? next.wishlist : onlyWishlist,
      },
    });
  };

  const filtered = PRODUCTS.filter((product) => {
    if (onlyWishlist && !wishlist.includes(product.id)) return false;
    if (category && product.category !== category) return false;
    if (q && q.trim()) {
      const term = q.trim().toLowerCase();
      return (
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      );
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8">
        <h1 className="font-serif text-4xl text-foreground sm:text-5xl">
          {onlyWishlist ? "Your Wishlist" : category ?? "The Boutique Collection"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "piece" : "pieces"} curated for effortless
          elegance.
        </p>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilter({ category: undefined, wishlist: undefined })}
              className={`rounded-full px-4 py-1.5 text-xs tracking-wider uppercase transition-colors ${
                !category && !onlyWishlist
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-foreground hover:bg-secondary"
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setFilter({ category: cat.name, wishlist: undefined })}
                className={`rounded-full px-4 py-1.5 text-xs tracking-wider uppercase transition-colors ${
                  category === cat.name && !onlyWishlist
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={q ?? ""}
              onChange={(e) => setFilter({ q: e.target.value || undefined })}
              placeholder="Search by name or fabric..."
              aria-label="Filter products"
              className="w-full rounded-sm border border-border bg-card py-2 pl-9 pr-8 text-sm text-foreground focus:border-dusty-rose focus:outline-none"
            />
            {q && (
              <button
                type="button"
                onClick={() => setFilter({ q: undefined })}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-2xl text-foreground">No pieces match your selection</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {onlyWishlist
              ? "Tap the heart on any piece to save it to your wishlist."
              : "Try clearing your search or exploring another category."}
          </p>
          <button
            type="button"
            onClick={() => setFilter({ category: undefined, q: undefined, wishlist: undefined })}
            className="mt-6 rounded-sm bg-primary px-6 py-2.5 text-xs font-medium tracking-widest text-primary-foreground uppercase"
          >
            View All Pieces
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}