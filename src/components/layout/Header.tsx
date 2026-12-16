import Link from "next/link";
import { Search, User, ShoppingBag, ChevronDown } from "lucide-react";

const NAV = [
  { label: "მაღაზია", href: "/", caret: true },
  { label: "ახალი", href: "/" },
  { label: "ბალაკლავები", href: "/" },
  { label: "ქუდები", href: "/" },
  { label: "კომპლექტები", href: "/" },
  { label: "საჩუქრები", href: "/" },
];

/**
 * Header modelled on houseplant.com: wordmark with a small drawn mark on the
 * left, plain sentence-case nav in the middle, three line icons on the right,
 * one hairline under the whole thing. No shadow, no rounded corners.
 */
export function Header() {
  return (
    <header className="border-rule bg-sand sticky top-0 z-50 border-b">
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center gap-8 px-[clamp(16px,4vw,48px)]">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <svg
            viewBox="0 0 100 100"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            aria-hidden="true"
          >
            <circle cx="42" cy="58" r="33" />
            <path d="M20 40c14 10 30 14 48 12M28 24c10 16 26 26 46 28" />
            <path d="M72 46l22-22M88 18l8 8" />
          </svg>
          <span className="text-[17px] leading-none font-bold tracking-[-0.01em]">
            ჩერია ფოტინე
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className="hover:text-bark/60 flex items-center gap-1 text-[14.5px] transition-colors"
            >
              {n.label}
              {n.caret ? <ChevronDown size={13} strokeWidth={2} /> : null}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            aria-label="ძიება"
            className="hover:bg-linen focus-visible:outline-marigold grid size-9 place-items-center transition-colors focus-visible:outline-2"
          >
            <Search size={19} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            aria-label="ანგარიში"
            className="hover:bg-linen focus-visible:outline-marigold grid size-9 place-items-center transition-colors focus-visible:outline-2"
          >
            <User size={19} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            aria-label="კალათა"
            className="hover:bg-linen focus-visible:outline-marigold relative grid size-9 place-items-center transition-colors focus-visible:outline-2"
          >
            <ShoppingBag size={19} strokeWidth={1.6} />
            <span className="bg-moss text-sand absolute top-1 right-0.5 grid size-[15px] place-items-center rounded-full text-[10px] tabular-nums">
              2
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
