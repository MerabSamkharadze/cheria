# Notifications — how Cheria learns an order arrived

**Status: not wired.** `notifyOrder` in `src/lib/notify.ts` is empty, so
`/order` is linked from nowhere and the site still leads with the DM. This
document is the plan for closing that, and afterwards the record of how the
channel works.

Everything below is one edit, not two: **filling in `notifyOrder` and linking
the form from the cart happen together.** An order sitting unseen in a table
is worse than a message she will certainly read, which is the whole reason
the form is currently unreachable.

## Why not Instagram, where she already is

This was the obvious first question and the answer is a hard no, so it is
written down rather than re-derived.

Instagram's Messaging API can only send a message to a person **within 24
hours of that person messaging the business account**. It exists so a
business can reply to a customer, not so a server can drop a note into its
owner's inbox. It also needs an Instagram Professional account, a connected
Facebook Page, a Meta app and App Review for `instagram_manage_messages` —
a week of paperwork for something that still would not do this job.

Sources, read 2026-12-18: [Meta's Instagram Messaging API
docs](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/messaging-api.md)
and the [24-hour window policy](https://www.keyapi.ai/blog/instagram-messaging-api-policy/).

**She does not have to leave Instagram, because two different things were
being confused.** Where the conversation happens is Instagram, unchanged —
the customer's contact is often their own handle and she answers there. How
she *learns* an order arrived is a doorbell, and the doorbell can be
anywhere.

And note that the DM path already delivers orders into her Instagram: the
cart's moss button copies the list and opens the thread, and the customer
sends it. The form is for the people who will not write a DM — which is
exactly why those orders need a doorbell of their own.

## Why a Telegram group rather than a direct chat

A bot cannot start a conversation: the recipient has to press **Start**
first. A group sidesteps that — a bot that is a member can post, and the
person joining only taps an invite link.

It is also the better shape for later:

- Both Merab and Cheria see the same list, so nothing depends on one phone.
- The chat id is fixed and does not change when someone joins or leaves.
- Anyone added later (a helper, a courier) sees the history.

`notifyOrder` will take a **comma-separated list of chat ids**, so adding a
second recipient is an environment change rather than a deploy of new code.

## Setup — what has to happen once

**Merab, about three minutes:**

1. Telegram → **@BotFather** → `/newbot` → a name and a username. BotFather
   answers with a **token**.
2. Create a group — „ჩერია — შეკვეთები" — and **add the bot as a member**.
3. In that group send exactly `/start@<botusername>`. Bots in groups run
   with privacy mode on and only see commands addressed to them, so a plain
   message will not register the chat.
4. Put the token in `.env.local`, not in a chat window or a commit:

   ```
   TELEGRAM_BOT_TOKEN="…"
   ```

**Cheria, one tap:** the group's invite link. No token, no settings, no
change to how her account is set up.

**Then, from the token alone:**

- read the chat id out of `getUpdates`,
- set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_IDS` on Vercel for production
  (and preview, so a preview deploy does not silently fail),
- fill in `notifyOrder`,
- link `/order` from the cart — the drawer and `/cart` both,
- place one real order and confirm the message arrives, then delete the row.

## What the message says

Everything she needs to answer without opening anything else:

```
🧶 ახალი შეკვეთა

• ვარსკვლავიანი ბალაკლავა — ზეთისხილისფერი — 1 ცალი
• ლილიის ჩანთა — ვარდისფერი — 2 ცალი

ნინო ბერიძე
+995 599 12 34 56
ბათუმი, საქართველო

„საჩუქრად მინდა, 20 დეკემბრამდე თუ მოასწრებთ"
```

Two notes on that.

**The emoji is allowed here.** VOICE.md bans emoji from the site, on the
grounds that the design system has no shadows, no corner radius and
hand-authored Mtavruli capitals, and an emoji in a heading reads as a
different document. A private Telegram message is not the site.

**The customer's contact is in it, deliberately** — unlike the runtime log,
which carries only the order id. A log is read by more people and kept
longer than a private chat, and the point of this message is that she can
reply without opening a dashboard.

## Rules the implementation must keep

- **It may never throw into the request path.** By the time it runs the
  order is already in Postgres; a Telegram outage must not turn a stored
  order into a 500 for the buyer. `/api/orders` wraps the call, and that is
  why `notifyOrder` returns `void` rather than something a caller branches
  on.
- **One `fetch`, no SDK.** `https://api.telegram.org/bot<token>/sendMessage`
  with `chat_id` and `text`. This repo has refused every dependency that did
  not pay for itself and a 40 KB client for one POST does not.
- **The token is a credential.** It lives in `.env.local` and in Vercel's
  environment, never in the repo, never in a log line, never in a reply.
  Anyone holding it can post as the bot; rotating it is `/revoke` in
  BotFather followed by a new value in both places.

## Alternatives, and why they are not first

- **Email** — needs a provider and, to send anywhere useful, a verified
  sending domain. The site is on `*.vercel.app`, so that is a separate piece
  of work. It is the right second channel once there is a domain, and it is
  also what the buyer's own confirmation will need (phase 2's last item).
- **SMS** — costs money per message and needs a provider account.
- **Nothing** — a real option, not a joke: the site keeps working exactly as
  it does today, DM-only, and the form stays unlinked. It loses only the
  people who will not write a DM.

---

See also: [PROJECT.md](./PROJECT.md) open question #4,
[ARCHITECTURE.md](./ARCHITECTURE.md) for where `/api/orders` and the admin
sit, and `src/lib/notify.ts`, which says the same thing in the place a
reader of the code will find it.
