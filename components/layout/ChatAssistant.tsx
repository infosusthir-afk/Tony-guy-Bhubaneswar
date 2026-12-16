"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Phone,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { chakraRateCard, toniRateCard } from "@/lib/rateCards";
import type { RateItem, RateSection } from "@/lib/rateCards";
import { booking, salon } from "@/lib/salon";

type VisitPath = "salon" | "spa";
type View = "welcome" | "categories" | "detail";
type Category = {
  title: string;
  items: RateItem[];
  href: string;
};
type Message = {
  role: "assistant" | "visitor";
  text: string;
  category?: Category;
};

const salonAnchors = [
  "haircuts-styling",
  "hair-spa",
  "hair-colour",
  "hair-treatments",
  "bridal-occasion-styling",
];

const greeting: Message[] = [
  {
    role: "assistant",
    text: `Welcome to TONI&GUY Bhubaneswar. I can help you explore salon services or Chakra Urban Spa.`,
  },
];

function getCategories(path: VisitPath): Category[] {
  const sections: RateSection[] = path === "salon" ? toniRateCard : chakraRateCard;
  return sections.map((section, index) => ({
    title: section.title,
    items: section.items,
    href:
      path === "salon"
        ? `/services#${salonAnchors[index]}`
        : `/spa#spa-category-${index + 1}`,
  }));
}

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(greeting);
  const [view, setView] = useState<View>("welcome");
  const [path, setPath] = useState<VisitPath | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const transcriptEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    transcriptEnd.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  function choosePath(nextPath: VisitPath) {
    setPath(nextPath);
    setView("categories");
    setSelectedCategory(null);
    setMessages((current) => [
      ...current,
      {
        role: "visitor",
        text: nextPath === "salon" ? "Salon services" : "Chakra Urban Spa",
      },
      {
        role: "assistant",
        text:
          nextPath === "salon"
            ? "Of course. What would you like to explore?"
            : "Take a moment for yourself. Which spa experience interests you?",
      },
    ]);
  }

  function chooseCategory(category: Category) {
    setSelectedCategory(category);
    setView("detail");
    setMessages((current) => [
      ...current,
      { role: "visitor", text: category.title },
      {
        role: "assistant",
        text: "Here are a few popular options. You can explore the full menu for more.",
        category,
      },
    ]);
  }

  function showCategories() {
    setSelectedCategory(null);
    setView("categories");
    setMessages((current) => [
      ...current,
      { role: "assistant", text: "Certainly. Choose another service category." },
    ]);
  }

  function startOver() {
    setMessages(greeting);
    setView("welcome");
    setPath(null);
    setSelectedCategory(null);
  }

  const categories = path ? getCategories(path) : [];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
      {isOpen && (
        <section
          id="service-assistant"
          aria-label="TONI&GUY service assistant"
          className="flex max-h-[min(38rem,calc(100dvh-7rem))] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden border border-ink/10 bg-white shadow-[0_24px_80px_-24px_rgba(0,0,0,0.38)]"
        >
          <header className="flex items-center justify-between gap-3 bg-ink px-5 py-4 text-paper">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center border border-champagne/55 text-champagne">
                <Sparkles aria-hidden className="size-5" strokeWidth={1.4} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium tracking-wide">
                  TONI&amp;GUY Bhubaneswar
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[0.65rem] text-paper/60">
                  <span aria-hidden className="size-1.5 rounded-full bg-champagne" />
                  Your salon &amp; spa guide
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center">
              {view !== "welcome" && (
                <button
                  type="button"
                  onClick={startOver}
                  aria-label="Start a new conversation"
                  className="flex size-10 items-center justify-center text-paper/70 transition-colors hover:text-paper"
                >
                  <RotateCcw aria-hidden className="size-4" strokeWidth={1.5} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close service assistant"
                className="flex size-10 items-center justify-center text-paper/70 transition-colors hover:text-paper"
              >
                <X aria-hidden className="size-5" strokeWidth={1.5} />
              </button>
            </div>
          </header>

          <div
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5"
            aria-live="polite"
            aria-relevant="additions"
          >
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${message.role === "visitor" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[90%] px-4 py-3 text-[0.82rem] leading-relaxed ${
                      message.role === "visitor"
                        ? "bg-ink text-paper"
                        : "bg-ivory text-ink/80"
                    }`}
                  >
                    <p>{message.text}</p>
                    {message.category && (
                      <div className="mt-3 border-t border-ink/10 pt-3">
                        <p className="eyebrow mb-2 text-[0.58rem] text-champagne">
                          Popular options
                        </p>
                        <ul className="space-y-2">
                          {message.category.items.slice(0, 3).map((item, itemIndex) => (
                            <li
                              key={`${item.name}-${itemIndex}`}
                              className="flex items-baseline justify-between gap-3 text-[0.75rem]"
                            >
                              <span className="text-ink/70">
                                {item.name}
                                {item.note && (
                                  <span className="ml-1 text-[0.65rem] text-ink/45">
                                    · {item.note}
                                  </span>
                                )}
                              </span>
                              <span className="shrink-0 font-medium text-ink">
                                {item.price}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={message.category.href}
                          onClick={() => setIsOpen(false)}
                          className="mt-3 inline-flex min-h-10 items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-champagne"
                        >
                          View full menu
                          <ArrowRight aria-hidden className="size-3.5" strokeWidth={1.6} />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={transcriptEnd} />
            </div>
          </div>

          <div className="border-t border-ink/10 bg-[#fbfaf7] px-4 py-4 sm:px-5">
            {view === "welcome" && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => choosePath("salon")}
                  className="flex min-h-11 w-full items-center justify-between border border-ink/15 bg-white px-3.5 text-left text-xs font-medium text-ink transition-colors hover:border-champagne"
                >
                  Salon services
                  <ArrowRight aria-hidden className="size-4 text-champagne" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => choosePath("spa")}
                  className="flex min-h-11 w-full items-center justify-between border border-ink/15 bg-white px-3.5 text-left text-xs font-medium text-ink transition-colors hover:border-champagne"
                >
                  Chakra Urban Spa
                  <ArrowRight aria-hidden className="size-4 text-champagne" strokeWidth={1.5} />
                </button>
              </div>
            )}

            {view === "categories" && (
              <div className="max-h-48 space-y-1.5 overflow-y-auto">
                {categories.map((category) => (
                  <button
                    key={category.title}
                    type="button"
                    onClick={() => chooseCategory(category)}
                    className="flex min-h-10 w-full items-center justify-between px-3 text-left text-xs text-ink/80 transition-colors hover:bg-white hover:text-ink"
                  >
                    {category.title}
                    <ArrowRight aria-hidden className="size-3.5 text-champagne" strokeWidth={1.5} />
                  </button>
                ))}
                <Link
                  href={path === "spa" ? "/spa" : "/services"}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-10 items-center px-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink/60 transition-colors hover:text-ink"
                >
                  Explore the full menu
                  <ArrowRight aria-hidden className="ml-2 size-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            )}

            {view === "detail" && selectedCategory && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={showCategories}
                  className="flex min-h-11 flex-1 items-center justify-center gap-2 border border-ink/15 px-3 text-[0.67rem] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-champagne"
                >
                  <ArrowLeft aria-hidden className="size-3.5" strokeWidth={1.5} />
                  More services
                </button>
                <a
                  href={booking.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Book an appointment via WhatsApp"
                  className="flex min-h-11 flex-1 items-center justify-center gap-2 bg-ink px-3 text-[0.67rem] font-semibold uppercase tracking-[0.1em] text-paper transition-colors hover:bg-champagne hover:text-ink"
                >
                  <MessageCircle aria-hidden className="size-3.5" strokeWidth={1.5} />
                  Book via WhatsApp
                </a>
              </div>
            )}

            {view === "welcome" && (
              <a
                href={salon.phone.href}
                className="mt-3 flex min-h-10 items-center justify-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink/65 transition-colors hover:text-ink"
              >
                <Phone aria-hidden className="size-3.5" strokeWidth={1.5} />
                Or call {salon.phone.display}
              </a>
            )}
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="service-assistant"
        aria-label={isOpen ? "Close TONI&GUY service assistant" : "Open TONI&GUY service assistant"}
        className="flex min-h-14 items-center justify-center gap-3 rounded-full bg-ink px-5 text-paper shadow-[0_10px_40px_-8px_rgba(0,0,0,0.5)] ring-1 ring-champagne/60 transition-all duration-300 hover:-translate-y-1 hover:bg-champagne hover:text-ink max-sm:size-14 max-sm:px-0"
      >
        {isOpen ? (
          <X aria-hidden className="size-5" strokeWidth={1.5} />
        ) : (
          <MessageCircle aria-hidden className="size-5" strokeWidth={1.5} />
        )}
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] max-sm:hidden">
          {isOpen ? "Close" : "Chat with us"}
        </span>
      </button>
    </div>
  );
}
