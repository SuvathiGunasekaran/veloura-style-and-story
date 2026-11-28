import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { useStore } from "@/context/store";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account — Veloura" },
      { name: "description", content: "Sign in or create your Veloura boutique account." },
      { property: "og:title", content: "Account — Veloura" },
      { property: "og:description", content: "Sign in or create your Veloura boutique account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { user, signInDemo, signOutDemo, wishlist } = useStore();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6) {
      toast.error("Please enter a valid email and a password of at least 6 characters.");
      return;
    }
    signInDemo({
      name: mode === "signup" && name.trim() ? name.trim() : email.split("@")[0] ?? "Guest",
      email: email.trim(),
    });
    toast.success(mode === "signup" ? "Welcome to Veloura!" : "Signed in to Veloura.");
    setPassword("");
  };

  if (user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-xs tracking-[0.22em] text-dusty-rose uppercase">Veloura Privé</p>
        <h1 className="mt-2 font-serif text-4xl text-foreground">Welcome back, {user.name}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{user.email}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          You have {wishlist.length} saved {wishlist.length === 1 ? "piece" : "pieces"} in your
          wishlist.
        </p>
        <button
          type="button"
          onClick={() => {
            signOutDemo();
            toast("Signed out");
          }}
          className="mt-8 rounded-sm border border-border px-7 py-2.5 text-xs font-medium tracking-[0.18em] text-foreground uppercase hover:bg-secondary"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-sm border border-border bg-card p-8">
        <div className="flex border-b border-border pb-4">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`flex-1 pb-2 text-xs font-medium tracking-[0.18em] uppercase ${
              mode === "login"
                ? "border-b-2 border-primary text-foreground"
                : "text-muted-foreground"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`flex-1 pb-2 text-xs font-medium tracking-[0.18em] uppercase ${
              mode === "signup"
                ? "border-b-2 border-primary text-foreground"
                : "text-muted-foreground"
            }`}
          >
            Create Account
          </button>
        </div>

        <h1 className="mt-6 font-serif text-3xl text-foreground">
          {mode === "login" ? "Welcome Back" : "Join Veloura"}
        </h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "signup" && (
            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
            />
          )}
          <input
            type="email"
            required
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="Password (min. 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-sm bg-primary py-3 text-xs font-medium tracking-[0.2em] text-primary-foreground uppercase hover:bg-primary/90"
          >
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}