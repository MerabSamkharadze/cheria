"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { Motif } from "@/components/texture/Motif";
import { useDisclosure } from "@/components/ui/Disclosure";
import { cn } from "@/lib/cn";
import { SORTS, toSearchString, type ProductQuery, type SortId } from "@/content/query";
import type { MotifId } from "@/content/types";

export type Option = { id: string; label: string; count: number; hex?: string; border?: boolean; motif?: MotifId };
export type FacetKey = "avail" | "color" | "motif" | "cat";
export type Facet = { key: FacetKey; caps: string; kind: "check" | "swatch" | "motif"; options: Option[] };

/**
 * Deliberately does NOT call useSearchParams().
 *
 * The page already awaits searchParams on the server and passes the parsed
 * query down as a prop, so these controls only ever WRITE. That removes the
 * whole class of "useSearchParams outside Suspense fails the production
 * build" errors, and one Suspense boundary with it.
 */
export function FilterControls({
  query,
  facets,
  total,
}: {
  query: ProductQuery;
  facets: Facet[];
  total: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [sheetOpen, setSheetOpen] = useState(false);
  // Destructured, not held as `filterRoot`: eslint-plugin-react-hooks v7
  // treats any `*Ref` member access during render as reading a ref value.
  const {
    open: filterOpen, setOpen: setFilterOpen, rootRef: filterRoot,
    triggerRef: filterTrigger, onBlurCapture: filterBlur, panelId: filterPanel,
  } = useDisclosure();
  const {
    open: sortOpen, setOpen: setSortOpen, close: closeSort, rootRef: sortRoot,
    triggerRef: sortTrigger, onBlurCapture: sortBlur, panelId: sortPanel,
  } = useDisclosure();

  const commit = (next: ProductQuery) => {
    const qs = toSearchString(next);
    startTransition(() => {
      // replace, not push: filtering should not bury the back button.
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    });
  };

  const toggle = (key: FacetKey, id: string) => {
    const current = query[key] as string[];
    const next = current.includes(id) ? current.filter((v) => v !== id) : [...current, id];
    commit({ ...query, [key]: next } as ProductQuery);
  };

  const active = facets.reduce((n, f) => n + (query[f.key] as string[]).length, 0);
  const clear = () => commit({ ...query, avail: [], color: [], motif: [], cat: [] });

  return (
    <div
      className={cn(
        "border-rule bg-sand/95 sticky top-[60px] z-30 border-b backdrop-blur-[2px] transition-opacity",
        pending && "opacity-60",
      )}
    >
    <div className="page-shell flex items-center gap-3 py-3">
      <p className="text-bark-45 text-[13px] tabular-nums">{total} ნივთი</p>

      {/* desktop: two disclosures */}
      <div ref={filterRoot} onBlurCapture={filterBlur} className="relative ml-auto hidden lg:block">
        <button
          ref={filterTrigger}
          type="button"
          aria-expanded={filterOpen}
          aria-controls={filterPanel}
          onClick={() => setFilterOpen((v) => !v)}
          className="focus-visible:outline-marigold flex cursor-pointer items-center gap-1.5 text-[13.5px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          ფილტრი
          {active ? <span className="text-bark-45 tabular-nums">({active})</span> : null}
          <ChevronDown size={13} className={cn("transition-transform motion-reduce:transition-none", filterOpen && "rotate-180")} />
        </button>
        <div
          id={filterPanel}
          hidden={!filterOpen}
          className="border-rule bg-paper absolute right-0 top-full z-40 mt-2 w-[310px] border p-5"
        >
          <FacetList facets={facets} query={query} onToggle={toggle} />
          {active ? (
            <button type="button" onClick={clear} className="hover-rule text-bark-45 hover:text-bark mt-4 cursor-pointer text-[13px] transition-colors">
              გასუფთავება
            </button>
          ) : null}
        </div>
      </div>

      <div ref={sortRoot} onBlurCapture={sortBlur} className="relative hidden lg:block">
        <button
          ref={sortTrigger}
          type="button"
          aria-expanded={sortOpen}
          aria-controls={sortPanel}
          onClick={() => setSortOpen((v) => !v)}
          className="focus-visible:outline-marigold flex cursor-pointer items-center gap-1.5 text-[13.5px] focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span className="text-bark-45">დალაგება:</span>
          <span className="font-medium">{SORTS[query.sort]}</span>
          <ChevronDown size={13} className={cn("transition-transform motion-reduce:transition-none", sortOpen && "rotate-180")} />
        </button>
        <div
          id={sortPanel}
          hidden={!sortOpen}
          className="border-rule bg-paper absolute right-0 top-full z-40 mt-2 w-[200px] border p-2"
        >
          {(Object.keys(SORTS) as SortId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                closeSort();
                commit({ ...query, sort: id });
              }}
              className={cn(
                "hover-ink block w-full cursor-pointer px-3 py-2 text-left text-[13.5px] [--ink-color:var(--color-linen)]",
                query.sort === id && "font-medium",
              )}
            >
              {SORTS[id]}
            </button>
          ))}
        </div>
      </div>

      {/* mobile: one sheet, same options */}
      <Dialog.Root open={sheetOpen} onOpenChange={setSheetOpen}>
        <Dialog.Trigger asChild>
          <button
            type="button"
            className="border-bark ml-auto flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-[13px] font-medium lg:hidden"
          >
            <SlidersHorizontal size={13} /> ფილტრი{active ? ` (${active})` : ""}
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="bg-bark/35 fixed inset-0 z-[60]" />
          <Dialog.Content
            aria-describedby={undefined}
            className="border-rule bg-sand fixed inset-y-0 right-0 z-[61] flex w-[min(92vw,380px)] flex-col border-l"
          >
            <div className="border-rule flex h-[60px] shrink-0 items-center justify-between border-b px-5">
              <Dialog.Title className="text-[15px] font-medium">ფილტრი და დალაგება</Dialog.Title>
              <Dialog.Close asChild>
                <button type="button" aria-label="დახურვა" className="hover-ink -mr-2 grid size-11 cursor-pointer place-items-center [--ink-color:var(--color-linen)]">
                  <X size={20} strokeWidth={1.6} />
                </button>
              </Dialog.Close>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
              <p className="text-bark-45 font-display mb-2.5 text-[11px] tracking-[0.15em]">ᲓᲐᲚᲐᲒᲔᲑᲐ</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {(Object.keys(SORTS) as SortId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => commit({ ...query, sort: id })}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1.5 text-[13px] transition-colors",
                      query.sort === id ? "border-bark bg-bark text-sand" : "border-rule hover:border-bark hover-ink [--ink-color:var(--color-linen)]",
                    )}
                  >
                    {SORTS[id]}
                  </button>
                ))}
              </div>
              <FacetList facets={facets} query={query} onToggle={toggle} />
            </div>
            <div className="border-rule flex shrink-0 gap-3 border-t p-5">
              {active ? (
                <button type="button" onClick={clear} className="border-bark flex-1 cursor-pointer border px-4 py-3 text-[14px]">
                  გასუფთავება
                </button>
              ) : null}
              <Dialog.Close asChild>
                <button type="button" className="bg-bark text-sand flex-1 cursor-pointer px-4 py-3 text-[14px] font-medium">
                  ჩვენება ({total})
                </button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
    </div>
  );
}

function FacetList({
  facets,
  query,
  onToggle,
}: {
  facets: Facet[];
  query: ProductQuery;
  onToggle: (key: FacetKey, id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      {facets.map((facet) => {
        const selected = query[facet.key] as string[];
        return (
          <fieldset key={facet.key}>
            <legend className="text-bark-45 font-display mb-2.5 text-[11px] tracking-[0.15em]">
              {facet.caps}
            </legend>

            {facet.kind === "swatch" ? (
              <div className="flex flex-wrap gap-2">
                {facet.options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => onToggle(facet.key, o.id)}
                    aria-pressed={selected.includes(o.id)}
                    title={`${o.label} (${o.count})`}
                    style={{ backgroundColor: o.hex }}
                    className={cn(
                      "focus-visible:outline-marigold relative size-[22px] cursor-pointer rounded-full border focus-visible:outline-2 focus-visible:outline-offset-[3px]",
                      o.border ? "border-bark-45/40" : "border-bark/20",
                      o.count === 0 && "opacity-35",
                      selected.includes(o.id) &&
                        "after:border-bark after:absolute after:-inset-1 after:rounded-full after:border",
                    )}
                  />
                ))}
              </div>
            ) : (
              <div className={cn(facet.kind === "motif" ? "flex flex-wrap gap-1.5" : "flex flex-col gap-1.5")}>
                {facet.options.map((o) =>
                  facet.kind === "motif" ? (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => onToggle(facet.key, o.id)}
                      aria-pressed={selected.includes(o.id)}
                      className={cn(
                        "flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12.5px] transition-colors",
                        selected.includes(o.id) ? "border-bark bg-bark text-sand" : "border-rule hover:border-bark hover-ink [--ink-color:var(--color-linen)]",
                        o.count === 0 && "opacity-45",
                      )}
                    >
                      {o.motif ? <Motif id={o.motif} size={12} /> : null}
                      {o.label}
                      <span className="tabular-nums opacity-60">{o.count}</span>
                    </button>
                  ) : (
                    <label
                      key={o.id}
                      className={cn("flex cursor-pointer items-center gap-2.5 text-[13.5px]", o.count === 0 && "opacity-45")}
                    >
                      <input
                        type="checkbox"
                        checked={selected.includes(o.id)}
                        onChange={() => onToggle(facet.key, o.id)}
                        className="accent-moss size-[15px] cursor-pointer"
                      />
                      {o.label}
                      <span className="text-bark-45 ml-auto tabular-nums">{o.count}</span>
                    </label>
                  ),
                )}
              </div>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}
