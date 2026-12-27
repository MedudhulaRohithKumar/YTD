# AWS Amplify Hosting Guide — Yadagirigutta Temple Portal

Deploy the **Sri Lakshmi Narasimha Swamy Devasthanam — Yadagirigutta** React/Vite application on **AWS Amplify Hosting** (no AWS Lambda required).

## Files Added
- `amplify.yml` — Amplify CI/CD build configuration outputting `dist/`
- `customHttp.yml` — Security headers and long-term caching for Vite bundles & temple images

---

## Option A: Git-Connected Continuous Deployment (Recommended)

1. Push this project folder to a GitHub repository (if you'd like, I can create and push it to your connected GitHub account).
2. Open the **AWS Amplify Console** → **Create new app** → choose **GitHub**.
3. Select the repository and branch (e.g., `main`).
4. Amplify auto-detects `amplify.yml` (`npm ci` → `npm run build` → `dist/`).
5. Click **Save and deploy**. Amplify provides an HTTPS URL automatically (`https://<branch>.<app-id>.amplifyapp.com`).

### SPA Routing Rewrite Rule (Recommended)
This app uses `HashRouter` (so all routes work out of the box), and adding a rewrite rule in **Amplify Console → Hosting → Rewrites and redirects** ensures deep links always resolve cleanly:

| Source address | Target address | Type |
| --- | --- | --- |
| `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json|webp)$)([^.]+$)/>` | `/index.html` | `200 (Rewrite)` |

---

## Option B: Manual Deploy (No Git Required)

1. Build locally:
   ```bash
   npm run build
   ```
2. Zip the contents of `dist/` (so `index.html` is at the zip root):
   ```bash
   cd dist && zip -r ../yadagirigutta-amplify.zip . && cd ..
   ```
3. In **AWS Amplify Console** → **Create new app** → **Deploy without Git provider** → upload `yadagirigutta-amplify.zip`.

---

## Optional: Database / Backend Note

- Out of the box, the Amplify frontend runs completely standalone using `localStorage` for demo bookings, e-Passes, and OTP sign-in.
- If you later want **Aurora PostgreSQL / RDS** persistence **without** Lambda, you can either use **AWS Amplify Gen 2 Data** (managed AppSync + DynamoDB) or connect an **AWS App Runner / Elastic Beanstalk** Node.js API backed by Aurora PostgreSQL and set `VITE_API_BASE_URL` in **Amplify → Environment variables**.
