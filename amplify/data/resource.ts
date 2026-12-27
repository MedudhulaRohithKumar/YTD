import { type ClientSchema, a, defineData } from '@aws-amplify/backend';
import { bookingService } from '../functions/booking-service/resource';

/**
 * Full-stack AWS AppSync GraphQL + Amazon DynamoDB data schema for Yadagirigutta Portal.
 * - Private devotee data (profile, family, bookings, offerings) uses strict Cognito owner authorization.
 * - Temple catalog tables (timings, darshan types, sevas, rooms, tenders) allow public read & admin writes.
 */
const schema = a.schema({
  // ================= PRIVATE DEVOTEE MODELS (Owner-Scoped) =================
  DevoteeProfile: a
    .model({
      fullName: a.string().required(),
      phone: a.string().required(),
      email: a.email(),
      dob: a.string(),
      city: a.string(),
      state: a.string(),
      gotram: a.string(),
      nakshatram: a.string(),
      idType: a.string(),
      idLast4: a.string(),
    })
    .authorization((allow) => [allow.owner(), allow.group('ADMINS')]),

  FamilyMember: a
    .model({
      name: a.string().required(),
      relation: a.string().required(),
      age: a.integer().required(),
    })
    .authorization((allow) => [allow.owner(), allow.group('ADMINS')]),

  Booking: a
    .model({
      refId: a.string().required(),
      type: a.enum(['Darshan', 'Seva', 'Accommodation', 'e-Hundi']),
      serviceId: a.string(),
      title: a.string().required(),
      date: a.string().required(),
      slot: a.string(),
      persons: a.integer(),
      nights: a.integer(),
      roomTier: a.string(),
      extraLaddus: a.integer(),
      amount: a.integer().required(),
      devoteeName: a.string().required(),
      gotram: a.string(),
      nakshatram: a.string(),
      status: a.enum(['Confirmed', 'Completed', 'Cancelled']),
    })
    .authorization((allow) => [allow.owner(), allow.group('ADMINS')]),

  EHundiOffering: a
    .model({
      receiptId: a.string().required(),
      fundId: a.string().required(),
      fundName: a.string().required(),
      amount: a.integer().required(),
      donorName: a.string().required(),
      gotram: a.string(),
      email: a.email(),
      anonymous: a.boolean(),
    })
    .authorization((allow) => [allow.owner(), allow.group('ADMINS')]),

  // ================= PUBLIC TEMPLE CATALOG (Read-Only for Guests) =================
  TempleTiming: a
    .model({
      slug: a.string().required(),
      period: a.enum(['morning', 'afternoon', 'evening']),
      timeRange: a.string().required(),
      startMinutes: a.integer().required(),
      endMinutes: a.integer().required(),
      title: a.string().required(),
      subtitle: a.string(),
      description: a.string().required(),
      tag: a.enum(['Ritual', 'Darshan', 'Break', 'VIP']),
      icon: a.string(),
    })
    .authorization((allow) => [
      allow.publicApiKey().to(['read']),
      allow.authenticated().to(['read']),
      allow.group('ADMINS'),
    ]),

  SevaItem: a
    .model({
      slug: a.string().required(),
      name: a.string().required(),
      category: a.string().required(),
      price: a.integer().required(),
      timing: a.string().required(),
      persons: a.integer().required(),
      dayRule: a.string(),
      prasadam: a.string(),
      description: a.string().required(),
      featured: a.boolean(),
    })
    .authorization((allow) => [
      allow.publicApiKey().to(['read']),
      allow.authenticated().to(['read']),
      allow.group('ADMINS'),
    ]),

  AccommodationBlock: a
    .model({
      slug: a.string().required(),
      name: a.string().required(),
      location: a.enum(['Uphill', 'Downhill']),
      acType: a.string().required(),
      totalUnits: a.integer().required(),
      priceMin: a.integer().required(),
      priceMax: a.integer().required(),
      capacity: a.integer().required(),
      distance: a.string(),
      description: a.string().required(),
    })
    .authorization((allow) => [
      allow.publicApiKey().to(['read']),
      allow.authenticated().to(['read']),
      allow.group('ADMINS'),
    ]),

  TenderNotice: a
    .model({
      refNo: a.string().required(),
      date: a.string().required(),
      closingDate: a.string().required(),
      category: a.string().required(),
      title: a.string().required(),
      summary: a.string().required(),
      status: a.enum(['Active', 'Upcoming', 'Archived']),
    })
    .authorization((allow) => [
      allow.publicApiKey().to(['read']),
      allow.authenticated().to(['read']),
      allow.group('ADMINS'),
    ]),

  // ================= SERVER-VERIFIED LAMBDA MUTATION =================
  VerifiedBookingResult: a.customType({
    refId: a.string().required(),
    title: a.string().required(),
    amount: a.integer().required(),
    status: a.string().required(),
    verifiedAt: a.string().required(),
  }),

  createVerifiedBooking: a
    .mutation()
    .arguments({
      type: a.enum(['Darshan', 'Seva', 'Accommodation', 'e-Hundi']),
      serviceId: a.string(),
      title: a.string(),
      date: a.string().required(),
      slot: a.string(),
      persons: a.integer(),
      nights: a.integer(),
      roomTier: a.string(),
      extraLaddus: a.integer(),
      customAmount: a.integer(),
      devoteeName: a.string().required(),
    })
    .returns(a.ref('VerifiedBookingResult'))
    .handler(a.handler.function(bookingService))
    .authorization((allow) => [allow.authenticated(), allow.publicApiKey()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
    apiKeyAuthorizationMode: {
      expiresInDays: 365,
    },
  },
});
