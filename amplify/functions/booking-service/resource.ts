import { defineFunction } from '@aws-amplify/backend';

export const bookingService = defineFunction({
  name: 'yadadri-booking-service',
  entry: './handler.ts',
  timeoutSeconds: 15,
  memoryMB: 256,
});
