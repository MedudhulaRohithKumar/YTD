import { defineAuth } from '@aws-amplify/backend';

/**
 * Amazon Cognito authentication for Sri Lakshmi Narasimha Swamy Devasthanam Portal.
 * Stores devotee identity & Sankalpam metadata as custom user attributes.
 */
export const auth = defineAuth({
  loginWith: {
    email: {
      verificationEmailStyle: 'CODE',
      verificationEmailSubject: 'Verify your Yadagirigutta Devotee Account',
      verificationEmailBody: (createCode) =>
        `Om Namo Narasimhaya!\n\nYour verification code for Sri Lakshmi Narasimha Swamy Devasthanam Portal is: ${createCode()}\n`,
    },
  },
  userAttributes: {
    fullname: { required: true, mutable: true },
    phoneNumber: { required: false, mutable: true },
    'custom:gotram': { dataType: 'String', mutable: true },
    'custom:nakshatram': { dataType: 'String', mutable: true },
    'custom:city': { dataType: 'String', mutable: true },
    'custom:state': { dataType: 'String', mutable: true },
    'custom:idType': { dataType: 'String', mutable: true },
    'custom:idLast4': { dataType: 'String', mutable: true },
  },
  groups: ['ADMINS', 'DEVOTEES'],
});
