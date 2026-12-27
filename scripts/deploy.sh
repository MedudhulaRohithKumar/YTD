#!/usr/bin/env bash
set -euo pipefail

# Build & deploy the Yadagirigutta Portal to AWS:
#   - API Gateway HTTP API + AWS Lambda (Node.js 22 ARM64)
#   - RDS Proxy + Amazon Aurora Serverless v2 (PostgreSQL)
#   - S3 + CloudFront hosting for React/Vite frontend

STACK_NAME="${STACK_NAME:-yadagirigutta-portal-prod}"
AWS_REGION="${AWS_REGION:-ap-south-1}" # Mumbai (closest region to Telangana)
ENV_NAME="${ENV_NAME:-prod}"
JWT_SECRET="${JWT_SECRET:-$(openssl rand -hex 32)}"

echo "=== 1/4 Building AWS Lambda TypeScript bundle ==="
(cd backend && npm ci && npm run typecheck && npm run build)

echo "=== 2/4 Deploying AWS SAM stack (${STACK_NAME} in ${AWS_REGION}) ==="
sam deploy \
  --template-file template.yaml \
  --stack-name "${STACK_NAME}" \
  --region "${AWS_REGION}" \
  --capabilities CAPABILITY_IAM \
  --resolve-s3 \
  --parameter-overrides \
    EnvironmentName="${ENV_NAME}" \
    JwtSecretValue="${JWT_SECRET}" \
    AllowDemoOtp="true"

API_URL=$(aws cloudformation describe-stacks --stack-name "${STACK_NAME}" --region "${AWS_REGION}" --query "Stacks[0].Outputs[?OutputKey=='ApiEndpoint'].OutputValue" --output text)
BUCKET=$(aws cloudformation describe-stacks --stack-name "${STACK_NAME}" --region "${AWS_REGION}" --query "Stacks[0].Outputs[?OutputKey=='FrontendBucketName'].OutputValue" --output text)
DIST_ID=$(aws cloudformation describe-stacks --stack-name "${STACK_NAME}" --region "${AWS_REGION}" --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDistributionId'].OutputValue" --output text)
FRONTEND_URL=$(aws cloudformation describe-stacks --stack-name "${STACK_NAME}" --region "${AWS_REGION}" --query "Stacks[0].Outputs[?OutputKey=='FrontendUrl'].OutputValue" --output text)

echo "=== 3/4 Building React/Vite frontend with VITE_API_BASE_URL=${API_URL} ==="
VITE_API_BASE_URL="${API_URL}" npm run build

echo "=== 4/4 Uploading dist/ to s3://${BUCKET} and invalidating CloudFront ==="
aws s3 sync dist/ "s3://${BUCKET}/" --delete --region "${AWS_REGION}"
aws cloudfront create-invalidation --distribution-id "${DIST_ID}" --paths "/*" >/dev/null

echo ""
echo "Deployment complete!"
echo "  Frontend URL : ${FRONTEND_URL}"
echo "  API Endpoint : ${API_URL}"
echo "  Next step    : Apply db/schema.sql and db/seed.sql to your Aurora cluster (see AWS_DEPLOYMENT.md)."
