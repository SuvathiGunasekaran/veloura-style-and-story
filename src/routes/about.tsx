import { createFileRoute, Link } from "@tanstack/react-router";
import promoImg from "@/assets/promo-editorial.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Veloura — Our Story" },
      {
        name: "description",
        content: "Discover the story, craftsmanship, and romantic feminine ethos behind Veloura.",
      },
      { property: "og:title", content: "About Veloura — Our Story" },
      {
        property: "og:description",
        content: "Discover the story, craftsmanship, and romantic feminine ethos behind Veloura.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs tracking-[0.24em] text-dusty-rose uppercase">The Maison</p>
        <h1 className="mt-3 font-serif text-5xl text-foreground sm:text-6xl">
          Shop Beauty, Live Stylish
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Veloura was born from a love of quiet romance—bias-cut mulberry silk, sunlit blush tones,
          and heirloom details designed to make every day feel softly ceremonial.
        </p>
      </div>

      <div className="mt-12 overflow-hidden rounded-sm">
        <img
          src={promoImg}
          alt="Veloura atelier textiles and florals"
          width={1440}
          height={768}
          className="h-[360px] w-full object-cover sm:h-[420px]"
        />
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-3">
        <div>
          <h2 className="font-serif text-2xl text-foreground">Thoughtful Fabrics</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            We source Grade-A Mongolian cashmere, natural linen-silk blends, and supple Italian
            calfskin chosen for how beautifully they age.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-foreground">Small-Batch Tailoring</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Each collection is released in considered quantities so every seam, pearl button, and
            drape receives unhurried attention.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-foreground">Keepsake Presentation</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Every order arrives tissue-wrapped in warm cream and blush grosgrain ribbon—ready to
            keep or gift.
          </p>
        </div>
      </div>

      <div className="mt-14 text-center">
        <Link
          to="/shop"
          search={{ category: undefined, q: undefined }}
          className="inline-block rounded-sm bg-primary px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-primary-foreground uppercase hover:bg-primary/90"
        >
          Explore the Collection
        </Link>
      </div>
    </div>
  );
}