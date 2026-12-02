import React from 'react';
import { NewZealandApplicationWizard } from '@/components/new-zealand/NewZealandApplicationWizard';

export const metadata = {
  title: 'Apply for New Zealand Visa | amaravisa',
  description: 'Complete your New Zealand tourist e-visa application online with fast verification and expert support.',
};

export default function NewZealandApplyPage() {
  return <NewZealandApplicationWizard />;
}
