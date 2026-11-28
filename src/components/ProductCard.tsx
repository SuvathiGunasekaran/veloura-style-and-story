import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { getDiscountPercent, type Product } from "@/data/products";
import { useStore } from "@/context/store";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercent(product);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={768}
            height={960}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {discount && (
          <span className="absolute left-3 top-3 rounded-sm bg-dusty-rose px-2.5 py-1 text-[11px] font-medium tracking-wider text-primary-foreground uppercase">
            -{discount}%
          </span>
        )}

        <button
          type="button"
          onClick={() => {
            toggleWishlist(product.id);
            toast(wishlisted ? "Removed from wishlist" : "Saved to wishlist");
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/85 text-foreground backdrop-blur-xs transition-colors hover:bg-background"
        >
          <Heart className={`h-4 w-4 ${wishlisted ? "fill-dusty-rose text-dusty-rose" : ""}`} />
        </button>

        <button
          type="button"
          onClick={() => {
            addToCart(product.id);
            toast.success(`Added ${product.name} to bag`);
          }}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-sm bg-primary/95 py-2.5 text-xs font-medium tracking-widest text-primary-foreground uppercase opacity-100 transition-all hover:bg-primary md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to Bag
        </button>
      </div>

      <div className="mt-3.5 flex flex-col gap-1">
        <span className="text-[11px] tracking-widest text-muted-foreground uppercase">
          {product.category}
        </span>
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="font-serif text-lg leading-snug text-foreground transition-colors hover:text-dusty-rose"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-foreground">${product.price}</span>
          {product.originalPrice && (
            <span className="text-muted-foreground line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </article>
  );
}