"use client";

export function NewsletterForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const email = new FormData(form).get("email") as string;
        // Basic confirmation — no backend yet
        if (email) {
          alert(`Thanks! We'll send updates to ${email}`);
          form.reset();
        }
      }}
      className="mt-4 flex"
    >
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        aria-label="Email address for newsletter"
        required
        className="newsletter-input"
      />
      <button
        type="submit"
        className="shrink-0 bg-accent px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-accent-strong active:translate-y-px"
      >
        Subscribe
      </button>
    </form>
  );
}
