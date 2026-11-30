# AK Groupz website: setting it up on a new laptop

This guide covers the files that are **not in git** and have to be copied by hand, and the steps that get the
website running on another laptop. It contains **no secret values**: only file and key names.

Created: 2026-11-30

---

## 1. File to copy from the old laptop (not in git)

It's in `.gitignore`, so `git clone` won't bring it. Copy it into the root of `akgroupz-website/`.

| File | What's in it | Used by |
|---|---|---|
| `.env.local` | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (the mailbox login for the contact form), `CONTACT_TO` (where enquiries go), `NEXT_PUBLIC_CLINKO_SUPABASE_URL`, `NEXT_PUBLIC_CLINKO_SUPABASE_KEY` (Clinko account-deletion page) | `npm run dev` |

⚠️ `SMTP_PASS` is the email account's password (or app password).
The two `NEXT_PUBLIC_CLINKO_…` values are the **public** Supabase URL + publishable key (the same as
`earning-app/.env`). Never put a Supabase secret key in this project.

`.env.example` (in git) explains every key if the file has to be rebuilt by hand.

### Making a zip on the old laptop
```bash
cd ~/Desktop/AK_Groupz/akgroupz-website
zip ~/Desktop/akgroupz-website-secrets.zip .env.local
```
(In Finder, `Cmd + Shift + .` shows the hidden `.env` files.)

⚠️ Keep this zip on a pendrive or in a password manager. Don't send it over WhatsApp or email.

### Don't copy these (they are rebuilt automatically)
| Folder / file | How it comes back |
|---|---|
| `node_modules/` | `npm install` |
| `.next/`, `.next-dev/` | `npm run dev` / `npm run build` |
| `next-env.d.ts`, `tsconfig.tsbuildinfo` | Created by Next.js / TypeScript |

---

## 2. Things that are not on the laptop

| What | Where |
|---|---|
| The live site's env vars | The host's dashboard (e.g. Vercel → Project → Settings → Environment Variables): the same keys as `.env.local` |
| Domain `akgroupz.in` + DNS | The domain registrar / host account |
| `app-ads.txt` (needed for Clinko ads, see `earning-app/next-release-pending-work/1.0.5.md`) | Goes in this repo's `public/` when it's added |

---

## 3. Tools to install on the new laptop

| Tool | Install | Check |
|---|---|---|
| Node.js (old laptop: v24) | https://nodejs.org or `brew install node` | `node -v` |
| Git + GitHub CLI | `brew install git gh` | `gh --version` |

---

## 4. Steps on the new laptop

```bash
# 1. GitHub login (the repo is on the Ayush-AK063 account)
gh auth login

# 2. Clone
mkdir -p ~/Desktop/AK_Groupz && cd ~/Desktop/AK_Groupz
git clone https://github.com/Ayush-AK063/akgroupz-website.git
cd akgroupz-website

# 3. Copy .env.local from section 1 into this folder, then check:
ls -a .env.local

# 4. Packages
npm install

# 5. Run
npm run dev        # http://localhost:3000
```

---

## 5. Scripts (quick reference)

| Script | What it does |
|---|---|
| `npm run dev` | Local site on http://localhost:3000 |
| `npm run build` / `npm run start` | Production build and run |
| `npm run lint` | Lint |

---

## 6. Checklist

- [ ] `.env.local` is in the `akgroupz-website/` root
- [ ] `npm install` finished without errors
- [ ] `npm run dev` → http://localhost:3000 opens the site
- [ ] Contact form: send a test enquiry → the email arrives (proves the SMTP values are right)
- [ ] Clinko account-deletion page loads (proves the Supabase values are right)
