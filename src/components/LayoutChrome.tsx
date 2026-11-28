import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/context/store";

export function AnnouncementBar() {
  return (
    <div className="bg-espresso px-4 py-2 text-center text-[11px] tracking-[0.18em] text-primary-foreground uppercase">
      Complimentary Express Shipping on Orders Over $150 · Gift Wrapping Included
    </div>
  );
}

export function Navbar() {
  const { cartCount, wishlist, setCartOpen } = useStore();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    void navigate({
      to: "/shop",
      search: { category: undefined, q: trimmed || undefined },
    });
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-sm p-1.5 text-foreground hover:bg-secondary lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link to="/" className="flex flex-col">
            <span className="font-serif text-2xl font-medium tracking-[0.14em] text-foreground uppercase sm:text-3xl">
              Veloura
            </span>
            <span className="hidden text-[9px] tracking-[0.26em] text-muted-foreground uppercase sm:block">
              Shop Beauty, Live Stylish
            </span>
          </Link>
        </div>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          <Link to="/" className="text-xs tracking-[0.16em] text-foreground uppercase transition-colors hover:text-dusty-rose">
            Home
          </Link>
          <Link
            to="/shop"
            search={{ category: undefined, q: undefined }}
            className="text-xs tracking-[0.16em] text-foreground uppercase transition-colors hover:text-dusty-rose"
          >
            Shop
          </Link>
          <Link
            to="/shop"
            search={{ category: "Dresses", q: undefined }}
            className="text-xs tracking-[0.16em] text-foreground uppercase transition-colors hover:text-dusty-rose"
          >
            Categories
          </Link>
          <Link to="/about" className="text-xs tracking-[0.16em] text-foreground uppercase transition-colors hover:text-dusty-rose">
            About
          </Link>
          <Link to="/contact" className="text-xs tracking-[0.16em] text-foreground uppercase transition-colors hover:text-dusty-rose">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <form onSubmit={handleSearch} className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces..."
              aria-label="Search products"
              className="w-44 rounded-full border border-border bg-card py-1.5 pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-dusty-rose focus:outline-none lg:w-52"
            />
          </form>

          <Link
            to="/shop"
            search={{ category: undefined, q: undefined, wishlist: true }}
            aria-label="Wishlist"
            className="relative p-1.5 text-foreground transition-colors hover:text-dusty-rose"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-dusty-rose text-[10px] font-medium text-primary-foreground">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to="/account"
            aria-label="Account"
            className="p-1.5 text-foreground transition-colors hover:text-dusty-rose"
          >
            <User className="h-5 w-5" />
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping bag"
            className="relative p-1.5 text-foreground transition-colors hover:text-dusty-rose"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 lg:hidden">
          <form onSubmit={handleSearch} className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dresses, bags, heels..."
              className="w-full rounded-sm border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground focus:border-dusty-rose focus:outline-none"
            />
          </form>
          <nav className="flex flex-col gap-3">
            <Link to="/" onClick={() => setMobileOpen(false)} className="text-xs tracking-[0.16em] uppercase">
              Home
            </Link>
            <Link
              to="/shop"
              search={{ category: undefined, q: undefined }}
              onClick={() => setMobileOpen(false)}
              className="text-xs tracking-[0.16em] uppercase"
            >
              Shop
            </Link>
            <Link
              to="/shop"
              search={{ category: "Dresses", q: undefined }}
              onClick={() => setMobileOpen(false)}
              className="text-xs tracking-[0.16em] uppercase"
            >
              Categories
            </Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="text-xs tracking-[0.16em] uppercase">
              About
            </Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="text-xs tracking-[0.16em] uppercase">
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <p className="font-serif text-3xl tracking-[0.14em] text-foreground uppercase">Veloura</p>
          <p className="mt-1 text-xs tracking-[0.22em] text-muted-foreground uppercase">
            Shop Beauty, Live Stylish
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A romantic feminine boutique crafting silk dresses, delicate knits, and timeless
            accessories designed to linger in your wardrobe for seasons to come.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-medium tracking-[0.18em] text-foreground uppercase">
            Boutique
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/shop" search={{ category: undefined, q: undefined }} className="hover:text-foreground">
                All Collections
              </Link>
            </li>
            <li>
              <Link to="/shop" search={{ category: "Dresses", q: undefined }} className="hover:text-foreground">
                Dresses
              </Link>
            </li>
            <li>
              <Link to="/shop" search={{ category: "Bags", q: undefined }} className="hover:text-foreground">
                Handbags
              </Link>
            </li>
            <li>
              <Link to="/shop" search={{ category: "Accessories", q: undefined }} className="hover:text-foreground">
                Accessories
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-medium tracking-[0.18em] text-foreground uppercase">
            Client Care
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/about" className="hover:text-foreground">
                Our Story
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-foreground">
                Contact Concierge
              </Link>
            </li>
            <li>
              <Link to="/account" className="hover:text-foreground">
                My Account
              </Link>
            </li>
            <li>
              <Link to="/checkout" className="hover:text-foreground">
                Checkout
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/80 px-4 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Veloura Maison. All rights reserved.
      </div>
    </footer>
  );
}