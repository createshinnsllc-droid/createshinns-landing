# CreateShinns Landing

## Deploy to Cloudflare Pages (free, 2 min)

```bash
# Option A — Cloudflare Wrangler (recommended)
npx wrangler pages project create createshinns-landing
npm run build
npx wrangler pages deploy dist --project-name=createshinns-landing

# Option B — GitHub + Cloudflare Pages dashboard
# 1. git remote add origin https://github.com/YOUR_USERNAME/createshinns-landing.git
# 2. git push -u origin main
# 3. Go to pages.cloudflare.com → New project → Connect to Git
#    Build command: npm run build
#    Build output: dist
#    Done — auto-deploys on every push

# Option C — Vercel (also free)
npx vercel --prod
```

## Go Live Checklist
- [ ] Deploy to Cloudflare / Vercel / GitHub Pages
- [ ] Swap STRIPE_SECRET_KEY to sk_live_... in ~/.hermes/.env
- [ ] Run: python3 /tmp/build_stripe_product.py  (recreates product + patches index.html)
- [ ] Test a $1 payment end-to-end
- [ ] Point createshinns.com to the deployed URL
