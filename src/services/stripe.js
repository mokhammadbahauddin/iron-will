import { initStripe } from '@stripe/stripe-react-native';

export const initializeStripe = () => {
  initStripe({
    publishableKey: 'pk_test_your_stripe_publishable_key',
    merchantIdentifier: 'merchant.com.ironwill',
  });
};
