import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import heroImg from "@/assets/hero-veloura.jpg";
import promoImg from "@/assets/promo-editorial.jpg";
import { CATEGORIES, PRODUCTS, TESTIMONIALS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Veloura — Shop Beauty, Live Stylish" },
      {
        name: "description",
        content: "Explore Veloura's latest feminine boutique collection of silk dresses, tops, bottoms, bags, footwear, and pearl accessories.",
      },
      { property: "og:title", content: "Veloura — Shop Beauty, Live Stylish" },
      {
        property: "og:description",
        content: "Explore Veloura's latest feminine boutique collection of silk dresses, tops, bottoms, bags, footwear, and pearl accessories.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const trendingProducts = PRODUCTS.filter((p) => p.trending);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Welcome to the Veloura Privé list.");
    setNewsletterEmail("");
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Veloura model in blush silk dress amidst garden roses"
          width={1600}
          height={960}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/75 via-espresso/40 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.28em] text-hero-foreground/85 uppercase">
              Autumn — Winter Atelier
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.06] font-normal text-hero-foreground sm:text-6xl lg:text-7xl">
              Explore Our Latest Collection
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-hero-foreground/90 sm:text-base">
              Fluid mulberry silk, petal-soft cashmere, and heirloom pearls crafted for effortless
              feminine elegance.
            </p>
            <div className="mt-8">
              <Link
                to="/shop"
                search={{ category: undefined, q: undefined }}
                className="inline-flex items-center gap-2.5 rounded-sm bg-cream px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-espresso uppercase transition-colors hover:bg-blush"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-4xl text-foreground sm:text-5xl">Shop by Category</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Curated silhouettes for every chapter of your wardrobe.
            </p>
          </div>
          <Link
            to="/shop"
            search={{ category: undefined, q: undefined }}
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.18em] text-foreground uppercase hover:text-dusty-rose"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to="/shop"
              search={{ category: cat.name, q: undefined }}
              className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-secondary"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                width={768}
                height={960}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-serif text-xl text-hero-foreground">{cat.name}</h3>
                <p className="mt-0.5 text-[11px] text-hero-foreground/80">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section className="bg-secondary/45 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-4xl text-foreground sm:text-5xl">Trending Now</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Most-loved pieces from our current boutique edit.
              </p>
            </div>
            <Link
              to="/shop"
              search={{ category: undefined, q: undefined }}
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.18em] text-foreground uppercase hover:text-dusty-rose"
            >
              Shop Trending
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Promotional Banner */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-sm">
          <img
            src={promoImg}
            alt="Veloura seasonal cashmere and silk edit"
            loading="lazy"
            width={1440}
            height={768}
            className="h-[420px] w-full object-cover sm:h-[460px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/50 to-transparent" />
          <div className="absolute inset-0 flex items-center px-8 sm:px-14">
            <div className="max-w-lg">
              <p className="text-xs tracking-[0.24em] text-blush uppercase">
                Limited Atelier Offer · Up to 20% Off
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-hero-foreground sm:text-5xl">
                The Rose &amp; Cashmere Event
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-hero-foreground/90">
                Enjoy private seasonal savings on select silk slips, organza blouses, and
                handcrafted calfskin bags—wrapped in our signature blush ribbon box.
              </p>
              <Link
                to="/shop"
                search={{ category: undefined, q: undefined }}
                className="mt-7 inline-flex items-center gap-2 rounded-sm bg-blush px-7 py-3 text-xs font-medium tracking-[0.2em] text-espresso uppercase transition-colors hover:bg-cream"
              >
                Shop the Edit
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-4xl text-foreground sm:text-5xl">New Arrivals</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Freshly tailored silhouettes just added to the salon.
            </p>
          </div>
          <Link
            to="/shop"
            search={{ category: undefined, q: undefined }}
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.18em] text-foreground uppercase hover:text-dusty-rose"
          >
            Discover All
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-blush/35 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif text-4xl text-foreground sm:text-5xl">
              Loved by Our Muses
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Notes from women who wear Veloura around the world.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-border/70 bg-card p-8"
              >
                <p className="font-serif text-xl leading-relaxed text-foreground italic">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-border/60 pt-4">
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.location}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl text-foreground sm:text-5xl">Join the Veloura List</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Receive private invitations to new arrivals, atelier lookbooks, and 10% off your first
          order.
        </p>
        <form
          onSubmit={handleNewsletter}
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address"
            required
            className="flex-1 rounded-sm border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-dusty-rose focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-sm bg-primary px-7 py-3 text-xs font-medium tracking-[0.2em] text-primary-foreground uppercase transition-colors hover:bg-primary/90"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
