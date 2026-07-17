import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/contact";

export function FloatingWhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const whatsappUrl = createWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablemos por WhatsApp"
      className={[
        "group fixed right-4 z-40 inline-flex min-h-12 min-w-12 items-center justify-center rounded-md border border-white/20 bg-[color:var(--navy)] text-[color:var(--navy-foreground)] shadow-[var(--shadow-elevated)] transition-all duration-300 sm:right-6",
        "bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      ].join(" ")}
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      <span className="pointer-events-none absolute bottom-full right-0 mb-2 hidden whitespace-nowrap rounded-md border border-border bg-card px-3 py-2 text-xs font-medium text-foreground opacity-0 shadow-[var(--shadow-soft)] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
        Hablemos por WhatsApp
      </span>
    </a>
  );
}
