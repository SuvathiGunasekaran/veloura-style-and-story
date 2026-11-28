import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { PRODUCTS, type Product } from "@/data/products";

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface DemoUser {
  name: string;
  email: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  user: DemoUser | null;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (productId: string, size?: string) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartCount: number;
  cartSubtotal: number;
  signInDemo: (user: DemoUser) => void;
  signOutDemo: () => void;
  getProduct: (id: string) => Product | undefined;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "veloura_cart_v1";
const WISHLIST_KEY = "veloura_wishlist_v1";
const USER_KEY = "veloura_user_v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      const savedWishlist = localStorage.getItem(WISHLIST_KEY);
      const savedUser = localStorage.getItem(USER_KEY);
      if (savedCart) setCart(JSON.parse(savedCart) as CartItem[]);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist) as string[]);
      if (savedUser) setUser(JSON.parse(savedUser) as DemoUser);
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
      if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [cart, wishlist, user, hydrated]);

  const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

  const addToCart = (productId: string, size?: string) => {
    const product = getProduct(productId);
    if (!product) return;
    const chosenSize = size ?? product.sizes[0] ?? "One Size";
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId && item.size === chosenSize);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.size === chosenSize
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { productId, size: chosenSize, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
  };

  const updateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const product = getProduct(item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const signInDemo = (nextUser: DemoUser) => setUser(nextUser);
  const signOutDemo = () => setUser(null);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        cartCount,
        cartSubtotal,
        signInDemo,
        signOutDemo,
        getProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}