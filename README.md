# FSA – Federal Star Academy · Go-live guide

This folder is the **live version** of FSA. It runs on your own website and stores everything in **Supabase**: accounts, tutors, tutor jobs, freelance projects and bids, messages and JazzCash / Easypaisa / NayaPay payments.

```
fsa-live/
├── index.html            ← the app (page layout and styles)
├── app.js                ← the app logic
├── config.js             ← put your Supabase URL + anon key here
├── theme.js              ← applies the saved Light/Dark theme before the page draws
├── _headers              ← security headers (Netlify / Cloudflare Pages)
└── supabase/schema.sql   ← run once in Supabase to create the database
```

Total cost to start: **free** (Supabase Free + Netlify or Cloudflare Pages Free). You only pay for a domain (about PKR 3,000–4,500 a year for `.com`, or a `.pk` from PKNIC).

---

## ✅ Already done for you
- Supabase project **fsa-federal-star-academy** created in the **TedXon** organisation, region **Mumbai (ap-south-1)**.
  - URL: `https://hpbixceyhveyiqvdvljt.supabase.co`
- Database created (all tables, security rules, server functions, realtime).
- `config.js` already contains the project URL and the public anon key.

**So skip to Step 4** (sign-in emails), then Step 5 (put the website online).

---

## Step 1 · Create the Supabase project (5 minutes)

1. Go to **supabase.com** → *Start your project* → sign in with GitHub or email.
2. **New project**:
   - Name: `fsa`
   - Database password: make a strong one and **save it somewhere safe**
   - Region: **Mumbai (ap-south-1)** or **Singapore** is closest to Pakistan. Choose **Mumbai** if most users are in Pakistan, or **Frankfurt / Middle East** if most are in the UAE or KSA.
3. Wait about 2 minutes for it to finish setting up.

## Step 2 · Create the database

1. In Supabase, open **SQL Editor** → **New query**.
2. Open `supabase/schema.sql`, copy **all** of it, paste it in and click **Run**.
3. You should see "Success. No rows returned". Under **Table Editor** you'll now see the tables: `profiles`, `tutor_reqs`, `applications`, `projects`, `bids`, `messages`, `payment_requests` and more.

What the schema protects:
- Members **cannot change their own coins**. Coins only change through server functions: applying (−10), bidding (−5), and an admin approving a payment or adding coins.
- **Messages** can be read only by the two people in the conversation.
- **Applications** to a tutor job are seen only by that teacher, the student who posted it and admins. Others see only the count.
- **Payments** (TID, phone number) are seen only by the payer and admins. A TID can't be submitted twice, and the price comes from the `coin_packs` table, never from the browser.
- **Reviews** can only be left by people who actually worked together (a completed project or a hired tutor).
- The **security question** answers are stored hashed, and each person can read only their own.

## Step 3 · Connect the app to Supabase

1. In Supabase: **Project Settings → API**.
2. Copy **Project URL** and the **anon public** key.
3. Open `config.js` and paste them:
   ```js
   window.FSA_CONFIG = {
     SUPABASE_URL: 'https://abcdxyz.supabase.co',
     SUPABASE_ANON_KEY: 'eyJhbGciOi...'
   };
   ```
   The anon key is designed to be public. **Never** put the `service_role` key in this file.

## Step 4 · Set up sign-in emails

In Supabase → **Authentication**:
1. **Sign In / Providers → Email**: keep *Email* enabled and *Confirm email* ON.
2. **URL Configuration**:
   - *Site URL*: your live address, e.g. `https://fsa.pk` (or the Netlify address from Step 5 for now).
   - *Redirect URLs*: add the same address. Add `http://localhost:8080` too if you test on your computer.
3. **Emails**: Supabase's built-in email sender is limited to a few emails per hour, which is fine for testing. Before launch, go to **Authentication → Emails → SMTP Settings** and connect a real sender, such as **Resend**, **Brevo** or **Zoho Mail** (all have free tiers), so confirmation and password-reset emails always arrive. You can also edit the email templates there (e.g. add "Federal Star Academy" and Urdu text).

## Step 5 · Put the website online

Pick **one**:

### Option A – Netlify (easiest, drag and drop)
1. Go to **app.netlify.com** → sign up.
2. **Add new site → Deploy manually**.
3. Drag the whole `fsa-live` folder onto the page.
4. You get a link such as `https://fsa-academy.netlify.app`. Put it in Supabase Step 4 (Site URL + Redirect URLs).

### Option B – Cloudflare Pages (fast in Pakistan and the Gulf, free)
1. **dash.cloudflare.com → Workers & Pages → Create → Pages → Upload assets**.
2. Name it `fsa`, upload the `fsa-live` folder, then **Deploy**.
3. You get `https://fsa.pages.dev`.

### Option C – Vercel / GitHub Pages
Both work. These are static files, so no build step is needed.

> To update the site later, edit the files and drag the folder in again (Netlify: *Deploys → drag and drop*), or connect a GitHub repo so every change goes live automatically.

## Step 6 · Your own domain (e.g. fsa.pk or federalstaracademy.com)

1. Buy the domain: `.com` from Namecheap, Cloudflare or GoDaddy; `.pk` from **pknic.net.pk** or a PK reseller.
2. In Netlify: **Domain management → Add a domain** and follow the DNS instructions (or in Cloudflare Pages: **Custom domains → Set up**).
3. HTTPS is set up for you automatically. The app **needs HTTPS** because the security-question check uses the browser's secure crypto.
4. Update Supabase **Site URL** and **Redirect URLs** to the new domain.

## Step 7 · Make yourself the admin

1. Open your live site and **create your account** (confirm the email, answer the onboarding questions).
2. In Supabase **SQL Editor** run (with your email):
   ```sql
   update public.profiles set is_admin = true
   where id = (select id from auth.users where email = 'you@example.com');
   ```
3. Reload the site. An **Admin** tab appears. There:
   - **Payment accounts**: tick JazzCash / Easypaisa / NayaPay and enter the account title and mobile number for each.
   - **Payments to verify**: check each TID in your wallet app, then click Approve (coins are added) or Reject (with a reason).
   - **Members**: add coins by hand (e.g. a welcome bonus for a teacher).
   - **Moderate posts**: remove spam.

Change coin prices any time in **Table Editor → coin_packs** (columns `coins` and `pkr`; untick `active` to hide a package).

## Step 8 · Before launch checklist

- [ ] Real SMTP connected (Step 4) and a test confirmation email received
- [ ] Payment accounts filled in and a real **PKR 10 test payment** approved end to end
- [ ] Two test accounts: post a tutor job with one and apply with the other; post a project and bid; send messages
- [ ] Privacy Policy and Terms pages ready (required for payments and for Google sign-in later)
- [ ] Supabase **Database → Backups** checked (daily backups are on the Pro plan; on Free, export weekly from **Database → Backups / pg_dump**)
- [ ] Turn on **Authentication → Attack Protection → CAPTCHA** (hCaptcha / Turnstile) if you get fake sign-ups

---

## Update 15 Dec 2026 · Admin user ID + password reset

- **Admin account (already created in the live database):** sign in with the User ID **admin FSA** (capitals and spaces do not matter) and the password you chose. It is an FSA admin (Admin tab). On the first sign-in FSA asks the welcome questions and a **security question**: answer it, because that is how the admin can reset a forgotten password. The account uses an internal address (`adminfsa@fsa-academy.local`) that receives no mail.
- **Sign in with email or User ID:** the sign-in box accepts either.
- **Forgot password?** Enter your email or User ID, answer **your security question**, and choose a new password on the spot (no email needed). 5 wrong answers lock the reset for 15 minutes. Members with an email can still choose **"Send me an email link instead"**.
- **Change password while signed in:** Profile → Security → *Change password* (asks for the current password first).
- Database part: `supabase/002_user_id_and_password_reset.sql` (already applied to the live project; run it once only on a NEW project). It does not contain any password.
- To give another member a User ID, in Supabase SQL Editor: `insert into public.login_ids (user_id, login_id) values ((select id from auth.users where email = 'them@example.com'), 'theirid');` (lower case, no spaces).

## How it works (for your developer)

- **Front end:** plain HTML + JavaScript (no build). `app.js` uses `@supabase/supabase-js@2` from jsDelivr.
- **Auth:** Supabase email + password with email confirmation and password reset. After sign-in:
  - first time → onboarding questions (roles, name, city, security question) → rows in `profiles` and `accounts`
  - new device → security question (SHA-256 with a per-user salt; 5 tries, then a 10-minute lock; reset takes 24 hours)
- **Data:** tables are read with `select`, and kept live with Supabase Realtime (`postgres_changes`). If Realtime is off, data still refreshes after each action.
- **Server functions (RPC):** `apply_to_req`, `hire_applicant`, `place_bid`, `award_bid`, `respond_award`, `complete_project`, `leave_review`, `submit_payment`, `approve_payment`, `reject_payment`, `admin_add_coins`. All are `security definer` and check permissions themselves.
- **Costs in the app:** apply = 10 coins, bid = 5 coins (change in `schema.sql` functions and `COST` in `app.js`).

## Next upgrades (when you're ready)

1. **Automatic JazzCash / Easypaisa checkout:** open merchant accounts, then add a Supabase **Edge Function** that creates the payment and receives the bank's callback, so coins are added without manual checks. The merchant secret keys go in Edge Function secrets, never in `config.js`.
2. **Phone (OTP) sign-in:** Supabase → Authentication → Phone, with Twilio or a Pakistani SMS gateway.
3. **Google sign-in:** Authentication → Providers → Google.
4. **Tutor / freelancer payouts:** a `payout_methods` table plus a withdraw request flow, like payments in reverse.
5. **File uploads** (CVs, assignment briefs, payment screenshots): Supabase Storage with private buckets.
6. **Android / iOS app:** wrap the site as a PWA or with Capacitor.
