import { z } from "zod";
import { MAX_QTY } from "./cart";
import { YARNS, type YarnId } from "./yarn";

/**
 * The wire boundary.
 *
 * ARCHITECTURE.md said Zod was "deliberately absent — `tsc` proves what it
 * would", and that a schema was for "when data arrives untyped over a wire".
 * A public `POST` is that moment and the first one in this project: every
 * other input is either authored in TypeScript or read back from storage
 * this code wrote. `tsc` proves nothing about a body a stranger sends.
 *
 * The browser gets none of this. The form uses native HTML constraints for
 * its own feedback and this module is the authority — which also keeps ~13 KB
 * of validator out of a bundle that currently ships none.
 */

/** A size, not a rule: a request for forty hats is a mistake or an attack. */
const MAX_ITEMS = 20;

export const orderItemSchema = z.object({
  slug: z.string().min(1).max(80),
  yarn: z.enum(Object.keys(YARNS) as [YarnId, ...YarnId[]]),
  qty: z.int().min(1).max(MAX_QTY),
});

export const customerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  /**
   * A phone number or an Instagram handle — whichever the buyer prefers,
   * because the brand answers on both. Deliberately not pattern-matched:
   * the catalogue ships to Georgia, Europe and the US, and a regex written
   * for `+995 5XX` rejects the diaspora this site exists to reach.
   */
  contact: z.string().trim().min(3).max(120),
  /** City and country in one line — see the form for why it is not two. */
  place: z.string().trim().min(2).max(120),
  note: z.string().trim().max(500).optional(),
});

export const orderPayloadSchema = z.object({
  items: z.array(orderItemSchema).min(1).max(MAX_ITEMS),
  customer: customerSchema,
  /**
   * Honeypot. A field no human sees and no human fills; a form-filling bot
   * fills everything it finds. Named for something a bot wants to type into.
   */
  website: z.string().max(0).optional(),
});

export type OrderItemInput = z.infer<typeof orderItemSchema>;
export type OrderPayload = z.infer<typeof orderPayloadSchema>;
export type OrderCustomer = z.infer<typeof customerSchema>;
