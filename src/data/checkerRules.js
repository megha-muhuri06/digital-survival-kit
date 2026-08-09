/* Sample Messages for Quick Testing in Safety Checker */

export const SAMPLE_CHECKER_INPUTS = [
  {
    id: 'sample-phish-sms',
    label: '🚨 Fake Bank SMS (Phishing)',
    text: 'URGENT: Your account has been temporarily locked due to 3 failed login attempts. Verify immediately at http://bankofamerica-sec-update.xyz/login within 24 hours to restore access.'
  },
  {
    id: 'sample-lottery-scam',
    label: '🎁 Prize / Winner Scam Email',
    text: 'Congratulations! You have been selected as the $5,000 Walmart Gift Card Winner! Dear Customer, click here immediately to enter your SSN and claim your reward.'
  },
  {
    id: 'sample-typo-url',
    label: '🌐 Typosquatting Website Link',
    text: 'http://paypal.com.user-verification-auth.top/signin'
  },
  {
    id: 'sample-safe-text',
    label: '✅ Safe Informational Message',
    text: 'Hi Sarah, your appointment with Dr. Johnson is confirmed for tomorrow at 2:30 PM. Reply 1 to confirm or 2 to reschedule.'
  }
];
