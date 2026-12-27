/**
 * Runtime detection helper for AWS Amplify Gen 2 outputs.
 * When deployed via AWS Amplify Hosting (`ampx pipeline-deploy`), `amplify_outputs.json`
 * is generated in the repo root and configures Cognito Auth + AppSync GraphQL + DynamoDB.
 * In local offline/standalone previews without `amplify_outputs.json`, the portal seamlessly
 * runs using localStorage (or `VITE_API_BASE_URL` if set).
 */

export interface AmplifyOutputsLike {
  auth?: { user_pool_id?: string; user_pool_client_id?: string; aws_region?: string };
  data?: { url?: string; aws_region?: string; api_key?: string };
}

let cachedMode: 'amplify' | 'rest' | 'local' = 'local';

export function detectBackendMode(): 'amplify' | 'rest' | 'local' {
  if (cachedMode !== 'local') return cachedMode;
  if (import.meta.env.VITE_API_BASE_URL) {
    cachedMode = 'rest';
    return cachedMode;
  }
  if (import.meta.env.VITE_AMPLIFY_DATA_URL) {
    cachedMode = 'amplify';
    return cachedMode;
  }
  return 'local';
}

export const BACKEND_MODE_LABEL: Record<'amplify' | 'rest' | 'local', string> = {
  amplify: 'AWS Amplify Gen 2 (Cognito + AppSync + DynamoDB)',
  rest: 'Custom REST API + PostgreSQL',
  local: 'Standalone Demo Cache (Ready for Amplify Gen 2)',
};
