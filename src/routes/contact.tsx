import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Concierge — Veloura" },
      {
        name: "description",
        content: "Reach Veloura's boutique concierge for styling advice, sizing, or order assistance.",
      },
      { property: "og:title", content: "Contact Concierge — Veloura" },
      {
        property: "og:description",
        content: "Reach Veloura's boutique concierge for styling advice, sizing, or order assistance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || !message.trim()) {
      toast.error("Please complete all fields with a valid email.");
      return;
    }
    toast.success("Thank you—our boutique concierge will reply within 24 hours.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-foreground sm:text-5xl">Contact Concierge</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Questions about sizing, styling, or gift orders? Write to our salon team below.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-5 rounded-sm border border-border bg-card p-8">
        <div>
          <label htmlFor="contact-name" className="block text-xs tracking-wider text-foreground uppercase">
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs tracking-wider text-foreground uppercase">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs tracking-wider text-foreground uppercase">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-2.5 text-sm focus:border-dusty-rose focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-sm bg-primary py-3 text-xs font-medium tracking-[0.2em] text-primary-foreground uppercase hover:bg-primary/90"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}