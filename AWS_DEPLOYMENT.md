# AWS Deployment Guide — Lambda + API Gateway + Aurora Serverless v2 (RDS)

This repository is ready to deploy on **AWS** in `ap-south-1` (Mumbai, closest region to Telangana) using **AWS SAM**.

## Architecture

```mermaid
flowchart LR
  User["Devotee Browser"] --> CF["Amazon CloudFront"]
  CF --> S3["Amazon S3 (React/Vite + Images)"]
  User --> APIGW["API Gateway HTTP API"]
  APIGW --> Lambda["AWS Lambda (Node.js 22 ARM64)"]
  Lambda --> SM["Secrets Manager (VPC Endpoint)"]
  Lambda --> Proxy["Amazon RDS Proxy (TLS Pooling)"]
  Proxy --> Aurora["Amazon Aurora Serverless v2 (PostgreSQL 16)"]
```

> **About Aurora vs. RDS:** Amazon Aurora **is** part of the Amazon RDS managed database family (`Engine: aurora-postgresql`). This stack provisions **Aurora Serverless v2 (PostgreSQL)** with **RDS Proxy** so Lambda scales cleanly from zero to peak festival load (Swathi Nakshatram / Brahmotsavams) without exhausting DB connections—you do **not** need a second standalone RDS instance unless you explicitly want a separate analytics database.

---

## Files Included

| File | Purpose |
| --- | --- |
| `template.yaml` | Full AWS SAM IaC: private VPC, Secrets Manager endpoint, Aurora Serverless v2, RDS Proxy, API Gateway HTTP API, Lambda (`arm64`, Node.js 22), private S3 bucket, CloudFront OAC |
| `db/schema.sql` | PostgreSQL schema (`devotees`, `otp_challenges`, `ritual_timings`, `darshan_types`, `sevas`, `accommodation_blocks`, `tenders_notifications`, `bookings`, `darshan_slot_inventory`) |
| `db/seed.sql` | Idempotent seed script populated with authentic Yadagirigutta timings, sevas, room blocks, and notices |
| `backend/src/handler.ts` | Lambda REST API handler with CORS, server-side tariff calculation, transactional slot quota locking (`FOR UPDATE`), and HMAC-SHA256 JWT OTP auth |
| `backend/src/db.ts` | Pooled `pg` client resolving credentials from AWS Secrets Manager (via RDS Proxy) or local `DATABASE_URL` |
| `src/lib/api.ts` | Typed frontend API client reading `VITE_API_BASE_URL` (falls back gracefully to local demo mode when unset) |
| `scripts/deploy.sh` | One-command build, SAM deploy, S3 sync, and CloudFront invalidation |

---

## Prerequisites

Install locally:
- **AWS CLI v2** (`aws configure` with IAM permissions for CloudFormation, Lambda, API Gateway, RDS, EC2/VPC, IAM, S3, CloudFront, Secrets Manager)
- **AWS SAM CLI**
- **Node.js 22+** and **psql** (PostgreSQL client)

---

## 1. Deploy the Stack

```bash
chmod +x scripts/deploy.sh
export AWS_REGION=ap-south-1
./scripts/deploy.sh
```

Or deploy manually with guided prompts:

```bash
cd backend && npm install && npm run build && cd ..
sam build --template-file template.yaml
sam deploy --guided
```

---

## 2. Initialize Aurora PostgreSQL Schema & Seed Data

Because Aurora lives inside **private VPC subnets** (never publicly accessible), run migrations from either:
- An **AWS Systems Manager (SSM) Session Manager** bastion EC2 instance inside the VPC, or
- A one-off migration Lambda/ECS task inside `PrivateSubnetA` / `PrivateSubnetB`.

```bash
# Example from inside the VPC (with credentials from Secrets Manager)
psql "host=<RdsProxyEndpoint> port=5432 dbname=yadagirigutta user=ygdadmin sslmode=require" \
  -f db/schema.sql \
  -f db/seed.sql
```

Verify the live API + database connection:

```bash
curl https://<ApiEndpoint>/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "yadagirigutta-lambda-api",
  "database": { "ok": 1, "db_time": "..." }
}
```

---

## 3. Switch Production OTP Delivery to Amazon SNS

In `template.yaml`, set `AllowDemoOtp: 'false'` after wiring `POST /api/auth/request-otp` to **Amazon SNS SMS** (or swap auth to **Amazon Cognito User Pools** for production phone/email login).

---

## Cost Optimization Notes

- **No NAT Gateway required:** The stack includes a **Secrets Manager VPC Interface Endpoint** instead of a NAT Gateway, saving ~\$32/month in fixed networking charges.
- **Aurora Serverless v2 (`0.5` – `4` ACU):** Automatically scales down during quiet hours and scales up during weekends and Brahmotsavams.
- **RDS Proxy:** Prevents connection storms during concurrent Lambda cold/warm scaling. (For very low dev budgets, you can point `DB_HOST` directly to `AuroraCluster.Endpoint.Address` and omit the proxy resource.)
- **Region:** Defaults to `ap-south-1` (Mumbai) for lowest latency from Hyderabad / Telangana.
