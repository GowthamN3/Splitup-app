# SplitUp

A shared trip-expense app you host yourself. Add members, log expenses by
category, split them four different ways, and see who owes whom with the
fewest transfers. Everyone on the trip opens one invite link and sees the
same ledger, updating live.

No app store, no accounts, no subscription. One folder of static files.

---

## What you get

| | |
|---|---|
| **Trips** | Unlimited, each with its own members, icon, currency |
| **Expenses** | 11 built-in categories + **your own**, date, notes, and **several payers on one bill** |
| **Split modes** | Equally · Exact amounts · Percentage · Shares (2:1 for a couple vs a single) |
| **Balances** | Net per person, plus the *minimum* set of transfers to settle |
| **Settle up** | Mark a transfer paid and it is logged |
| **Insights** | Per head, per day, category breakdown, biggest expenses |
| **Live sync** | Everyone with the link, in real time |
| **Offline** | Keeps working with no signal; syncs when you are back |
| **Export** | Excel workbook (4 sheets), CSV, WhatsApp-ready summary |
| **Install** | "Add to Home Screen" on Android and iPhone — opens like a real app |

Rounding is done in paise/cents as whole numbers, so balances always
add up to exactly zero. No drifting one-rupee errors.

---

## Part 1 — Put it online (10 minutes)

### Using GitHub Pages (free)

1. Create a new repository on GitHub, e.g. `splitup`. Make it **Public**
   (GitHub Pages needs public on free accounts).
2. Upload every file in this folder to the repository root:

   ```
   index.html
   config.js
   manifest.json
   icon.svg
   firestore.rules
   README.md
   ```

   Web UI: **Add file → Upload files → drag them in → Commit**.

   Or from a terminal:

   ```bash
   git init
   git add .
   git commit -m "SplitUp"
   git branch -M main
   git remote add origin https://github.com/<your-username>/splitup.git
   git push -u origin main
   ```

3. In the repository: **Settings → Pages → Source: Deploy from a branch →
   Branch: `main`, folder `/ (root)` → Save**.
4. Wait about a minute. Your app is at:

   ```
   https://<your-username>.github.io/splitup/
   ```

That URL is the app. Open it on your phone and use **Add to Home Screen** —
it gets its own icon and opens full-screen with no browser bars.

> `firestore.rules` and `README.md` sitting in the repo are harmless;
> they are just text files, never loaded by the app.

**Other hosts:** Netlify (drag the folder onto netlify.com/drop),
Cloudflare Pages, or Vercel all work the same way. It is plain static
files — any web host will do.

---

## Part 2 — Turn on live sharing (5 minutes)

Until you do this, the app works fine but stores everything in one
browser, so friends cannot see your trip.

Everything below is on Firebase's free tier. No card, no billing.
A trip with a few thousand expenses will not come close to the limits.

1. Go to <https://console.firebase.google.com> → **Create a project**.
   Any name. You can turn Google Analytics **off**.
2. **Build → Firestore Database → Create database** → *production mode* →
   location `asia-south1` (Mumbai) if you are in India.
3. **Build → Authentication → Get started → Sign-in method →
   Anonymous → Enable → Save**.
   (This is what lets friends use the app without making an account.)
4. **Firestore Database → Rules** tab → select everything that is there,
   delete it, paste the whole contents of `firestore.rules` → **Publish**.
5. **Project settings** (gear icon, top left) → scroll to *Your apps* →
   click the **`</>`** (Web) icon → nickname it → **Register app**.
6. Firebase shows you a `firebaseConfig = { ... }` block. Copy your six
   values into the matching lines in **`config.js`**, then commit and push
   that file.

Reload the app. The pill at the top right should read **live**.

### Is it safe to put the Firebase keys in a public repo?

Yes. Firebase web config values are public identifiers by design — every
Firebase web app ships them in its JavaScript. What protects your data is
the rules file from step 4, not secrecy of the keys.

What the rules give you: a trip can only be opened by someone who has its
random ID, i.e. someone you sent the invite link to, and nobody can list
all the trips. The trade-off is the same one Tricount and Splitwise make
with share links — **anyone holding the link can view and edit that trip**,
so send it only to the people on the trip.

---

## Using it

**Start a trip** → name it, pick an icon, type your friends' names one per
line.

**Invite them** → 🔗 in the top bar → *Copy link* or *WhatsApp*. They open
it, tap their name (or type a new one), and they are in. Nothing to
install, no sign-up.

**Tell the app who you are** → the banner on the Expenses tab. That is how
it knows whose "you owe ₹X" to show. It is stored on each person's own
phone, so everyone sees their own position.

**Add an expense** → amount, who paid, how to split. *Exact* is for an
itemised bill, *Shares* is for "the couple counts as 2, I count as 1",
*Percentage* for everything else. The share each person lands on is shown
live as you type.

**One bill, two payers?** Tap *Split the payment between several people*
and enter what each person put in.

**Your own categories.** Members tab → *Categories* → **New category** →
name it (Alcohol, Permits, Tips), pick an icon and a colour. It then
appears in the expense editor, the filter dropdown, the Insights
breakdown and the Excel export, colour-coded throughout. You can also
create one without leaving the expense editor: tap the dashed **+ New**
chip at the end of the category row. Categories are per trip, and a
category in use can't be deleted until those expenses are moved.

**Couples and families → Shared wallets.** Members tab → *Shared wallets*
→ **New shared wallet** → tick the people who share one purse (e.g.
Dharani + Priya). Everyone still gets their own individual share on every
expense, but money owed *inside* a wallet cancels out, and Settle up shows
one line per wallet instead of per person.

The Balances tab then has a **By wallet / Per person** toggle. The wallet
view shows the group's net position with each member's own figures
underneath, so you can still see who actually paid what. Marking a wallet
transfer paid pre-fills the two people with the largest balances, and you
can change either before saving.

Shared wallets are optional — skip them and the app behaves exactly as
before.

**Settle up** → the Balances tab works out the fewest transfers. Tap
*Mark paid* when the money actually moves.

**Insights** → tap any category in *Where the money went* to expand it and
see every expense in that category — what it was, who paid, when, and how
it was split.

**Deleting** → a trip has a 🗑 next to it on the home screen (and a Delete
trip button in Members → Trip settings). Expenses are deleted by opening
them and tapping Delete.

**If balances look wrong after deleting expenses**, check *Payments
recorded* at the bottom of the Balances tab. A payment you marked as paid
keeps affecting balances even when the expenses behind it are gone — that
is deliberate, since the money really moved. Delete the payment, or use
**Clear all payments**, to reset everyone to zero.

**Export** → ⋯ menu → Excel gives you four sheets: every expense with a
column per person, balances, settle-up, and a category summary.

---

## Troubleshooting

**Pill says `offline` / `this device`** — `config.js` is empty or one of
the six values has a typo. Open the browser console (on a phone: use
Chrome on a laptop against the same URL) and look for a Firebase error.

**"Missing or insufficient permissions"** — step 4 (rules) or step 3
(Anonymous sign-in) was skipped.

**Invite link opens an empty app** — the friend opened it before you
pushed `config.js`, or they opened a `file://` copy instead of the
`https://` URL.

**Testing on your laptop** — don't double-click `index.html`; browsers
block module loading from `file://`. Run:

```bash
python3 -m http.server 8000
```

then open <http://localhost:8000>.

---

## Where your data lives

In your own Firebase project, under `trips/{tripId}`, with `expenses` and
`payments` as subcollections. You can see every row in the Firebase
console, export it, or delete it. Nobody else — not a company, not me —
has a copy.

If you ever want out: ⋯ → Download Excel. That file is the whole trip.
