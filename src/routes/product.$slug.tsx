import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { getDiscountPercent, PRODUCTS } from "@/data/products";
import { useStore } from "@/context/store";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.product.name} — Veloura` : "Piece Unavailable — Veloura" },
      {
        name: "description",
        content: loaderData ? loaderData.product.description : "Veloura boutique piece.",
      },
      {
        property: "og:title",
        content: loaderData ? `${loaderData.product.name} — Veloura` : "Veloura",
      },
      {
        property: "og:description",
        content: loaderData ? loaderData.product.description : "Veloura boutique piece.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { product } = Route.useLoaderData();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "One Size");
  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercent(product);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/shop"
        search={{ category: product.category, q: undefined }}
        className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-muted-foreground uppercase hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to {product.category}
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            width={768}
            height={960}
            className="h-full w-full object-cover"
          />
          {discount && (
            <span className="absolute left-4 top-4 rounded-sm bg-dusty-rose px-3 py-1 text-xs font-medium tracking-wider text-primary-foreground uppercase">
              Save {discount}%
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs tracking-[0.22em] text-muted-foreground uppercase">
            {product.category}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">{product.name}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-serif text-3xl text-foreground">${product.price}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
          <p className="mt-3 text-xs tracking-wide text-foreground">{product.fabric}</p>

          <div className="mt-8">
            <p className="text-xs font-medium tracking-[0.16em] text-foreground uppercase">
              Select Size
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-12 rounded-sm border px-4 py-2 text-xs font-medium transition-colors ${
                    selectedSize === size
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-dusty-rose"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                addToCart(product.id, selectedSize);
                toast.success(`Added ${product.name} (${selectedSize}) to bag`);
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-primary px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-primary-foreground uppercase transition-colors hover:bg-primary/90"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => {
                toggleWishlist(product.id);
                toast(wishlisted ? "Removed from wishlist" : "Saved to wishlist");
              }}
              className="flex items-center justify-center gap-2 rounded-sm border border-border bg-card px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-foreground uppercase transition-colors hover:bg-secondary"
            >
              <Heart className={`h-4 w-4 ${wishlisted ? "fill-dusty-rose text-dusty-rose" : ""}`} />
              {wishlisted ? "Saved" : "Wishlist"}
            </button>
          </div>
        </div>
      </div>

      <section className="mt-20 border-t border-border pt-14">
        <h2 className="font-serif text-3xl text-foreground">You May Also Love</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}