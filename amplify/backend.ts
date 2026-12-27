import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource';
import { data } from './data/resource';
import { bookingService } from './functions/booking-service/resource';

/**
 * Full-stack AWS Amplify Gen 2 Backend Definition for Sri Lakshmi Narasimha Swamy Devasthanam Portal.
 * Provisions automatically on Amplify deploy:
 *   1. Amazon Cognito User Pool (auth)
 *   2. AWS AppSync GraphQL API + Amazon DynamoDB tables (data)
 *   3. AWS Lambda tariff verification & pass generator (bookingService)
 */
defineBackend({
  auth,
  data,
  bookingService,
});
