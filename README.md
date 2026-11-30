# Jayshri Enterprises — Rope Suspended Platform Rental Website

Static multi-page website for **Jayshri Enterprises** (`jayshrienterprises.in`), Panvel, Navi Mumbai – 410206, Maharashtra, India.

- **Address:** Flat 705, Panchdhara Society, Plot No. 27, Sector 5A, Karanjade, Panvel, Navi Mumbai – 410206, Maharashtra, India
- **Email:** `info@jayshrienterprises.in`
- **Phone / WhatsApp:** `+91 8591556778`
- **Custom Domain:** `jayshrienterprises.in` (configured in `CNAME`)
- **GitHub Organization:** `https://github.com/jayshrienterprises`
- **GitHub Pages Repository:** `https://github.com/jayshrienterprises/jayshrienterprises.github.io`

## Local Preview

Run any static HTTP server from this directory:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173`.

## Final Push & GitHub Pages Activation

The GitHub organization (`jayshrienterprises`), public repository (`jayshrienterprises/jayshrienterprises.github.io`), and Spaceship DNS records for `jayshrienterprises.in` are already configured. To publish the static files from this local directory:

```bash
git init -b main
git add -A
git commit -m "Initial static website for Jayshri Enterprises"
git remote add origin https://github.com/jayshrienterprises/jayshrienterprises.github.io.git
git push -u origin main
```

Then enable GitHub Pages on `main` (`/` root) and bind `jayshrienterprises.in`:

```bash
gh api -X POST repos/jayshrienterprises/jayshrienterprises.github.io/pages -f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/'
gh api -X PUT repos/jayshrienterprises/jayshrienterprises.github.io/pages -f cname=jayshrienterprises.in
```

Once DNS resolves and TLS provisions, enable **Enforce HTTPS** in repository **Settings -> Pages** (or via `gh api -X PUT repos/jayshrienterprises/jayshrienterprises.github.io/pages -F https_enforced=true`).

## Configured Spaceship DNS Records (`jayshrienterprises.in`)

- **Nameservers:** `launch1.spaceship.net`, `launch2.spaceship.net`
- `A` `@` -> `185.199.108.153` (TTL 30 min)
- `A` `@` -> `185.199.109.153` (TTL 30 min)
- `A` `@` -> `185.199.110.153` (TTL 30 min)
- `A` `@` -> `185.199.111.153` (TTL 30 min)
- `CNAME` `www` -> `jayshrienterprises.github.io` (TTL 30 min)
