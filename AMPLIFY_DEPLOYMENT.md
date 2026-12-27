# Full-Stack Deployment on AWS Amplify Gen 2

This repository (`MedudhulaRohithKumar/YTD`) now contains a complete **AWS Amplify Gen 2** backend (`amplify/`) alongside the React + Vite frontend (`src/`).

## What AWS Amplify Automatically Deploys

1. **Frontend Hosting & CDN** — Vite production build served from `dist/` with SPA headers from [customHttp.yml](./customHttp.yml).
2. **Authentication (`amplify/auth/resource.ts`)** — Amazon Cognito User Pool with email verification, strong password policy, `ADMINS` / `DEVOTEES` groups, and custom Sankalpam attributes (`gotram`, `nakshatram`, `city`, `state`, `idType`, `idLast4`).
3. **Database & API (`amplify/data/resource.ts`)** — AWS AppSync GraphQL API + Amazon DynamoDB tables:
   - Owner-scoped private models: `DevoteeProfile`, `FamilyMember`, `Booking`, `EHundiOffering`
   - Public-read catalog models: `TempleTiming`, `SevaItem`, `AccommodationBlock`, `TenderNotice`
4. **Server-Side Pricing Verification (`amplify/functions/booking-service/`)** — AWS Lambda mutation `createVerifiedBooking` validates official Darshan, Seva, Accommodation, and e-Hundi tariffs server-side and generates `YGD-XXX-NNNNN` pass IDs.

## One-Time Setup in AWS Amplify Console

1. Open **AWS Amplify Console** → **Create new app** → **GitHub** → select `MedudhulaRohithKumar/YTD` (`main` branch).
2. **Backend Build:** Amplify automatically detects [amplify.yml](./amplify.yml) and runs:
   - `backend`: `npx ampx pipeline-deploy --branch $AWS_BRANCH --app-id $AWS_APP_ID`
   - `frontend`: `npm run build`
3. **IAM Service Role:** When prompted, let Amplify create/attach the standard `AmplifySSRLoggingRole` / Gen 2 deploy role (needs permissions for CloudFormation, Cognito, AppSync, DynamoDB, and Lambda).
4. **Deploy:** Click **Save and deploy**. Both the backend stack and frontend site deploy together in ~4–6 minutes.
5. **Local Cloud Sandbox (optional):**
   ```bash
   npm install --save-dev @aws-amplify/backend @aws-amplify/backend-cli typescript
   npm install aws-amplify
   npx ampx sandbox
   ```

> **Note:** In local offline previews (when `amplify_outputs.json` is not present), the frontend cleanly falls back to `localStorage` demo persistence with zero runtime errors.
>
> **Alternative Self-Hosted Backend:** An optional standalone REST API + Aurora PostgreSQL / SAM stack also lives under `backend/`, `db/`, and `template.yaml` (see [AWS_DEPLOYMENT.md](./AWS_DEPLOYMENT.md)).
