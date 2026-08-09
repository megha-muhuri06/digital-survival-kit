/* Interactive Practice Scenarios Dataset */

export const SCENARIOS = [
  {
    id: 'scen-sms-bank',
    title: 'The Urgent Bank Text Scam',
    category: 'Smishing / SMS Trap',
    difficulty: 'Beginner',
    interfaceType: 'sms',
    sender: 'BankAlerts (889-21)',
    messageContent: 'URGENT: Suspicious charge of $894.50 at Target Chicago. If this was NOT you, tap http://chase-security-verify.xyz/cancel immediately within 15 minutes to block card.',
    redFlags: [
      { id: 'rf-1', element: 'Urgent language ("within 15 minutes")', explanation: 'Creates panic so you click without checking.' },
      { id: 'rf-2', element: 'Suspicious domain (`chase-security-verify.xyz`)', explanation: 'The real Chase domain is chase.com, not an .xyz address.' },
      { id: 'rf-3', element: 'HTTP Unencrypted link', explanation: 'No secure HTTPS protocol.' }
    ],
    choices: [
      {
        id: 'c-1',
        text: 'Tap the link immediately to prevent the $894.50 charge.',
        isCorrect: false,
        feedback: '❌ DANGEROUS! The link leads to a fake login page that steals your bank account password and 2FA code.'
      },
      {
        id: 'c-2',
        text: 'Ignore the text link and open your official bank app or call the phone number printed on the back of your debit card.',
        isCorrect: true,
        feedback: '✅ PERFECT DECISION! By checking through official channels, you safely confirm there was no actual unauthorized charge.'
      },
      {
        id: 'c-3',
        text: 'Reply to the text asking for more details.',
        isCorrect: false,
        feedback: '⚠️ CAUTION! Replying confirms to the scammers that your phone number is active and monitored, leading to more scam texts.'
      }
    ]
  },
  {
    id: 'scen-email-giftcard',
    title: 'The Urgent Boss Gift Card Request',
    category: 'Email Phishing / Executive Impersonation',
    difficulty: 'Intermediate',
    interfaceType: 'email',
    sender: 'CEO John Smith <john.smith.ceo.company@gmail.com>',
    messageContent: 'Hi, I am in an urgent executive meeting with clients right now. I need you to purchase five $100 Apple Gift Cards immediately and send me the codes on the back. I will reimburse you by end of day. Do not call me as I am presenting.',
    redFlags: [
      { id: 'rf-1', element: 'Sender email is `@gmail.com`', explanation: 'Your CEO would send emails from your official company domain, not a free Gmail account.' },
      { id: 'rf-2', element: 'Request to buy Gift Cards', explanation: 'Gift cards are non-refundable untraceable currency favored by scammers.' },
      { id: 'rf-3', element: '"Do not call me" constraint', explanation: 'Prevents you from verbally confirming the request.' }
    ],
    choices: [
      {
        id: 'c-1',
        text: 'Rush out to buy the gift cards so you don\'t upset your boss.',
        isCorrect: false,
        feedback: '❌ SCAMMED! Your real boss never sent this. Gift card requests are a classic Business Email Compromise (BEC) scam.'
      },
      {
        id: 'c-2',
        text: 'Call your boss on their verified phone number or speak with HR/IT to confirm the request.',
        isCorrect: true,
        feedback: '✅ EXCELLENT SAFETY HYGIENE! Verifying outside the suspicious email thread protects company funds.'
      }
    ]
  },
  {
    id: 'scen-browser-popup',
    title: 'The Fake Tech Support Virus Alert',
    category: 'Browser Tech Support Scam',
    difficulty: 'Beginner',
    interfaceType: 'browser',
    sender: 'SYSTEM CRITICAL WARNING (Fake Browser Alert)',
    messageContent: '⚠️ WINDOWS SYSTEM INFECTED! ZEUS VIRUS DETECTED! Your hard drive will be wiped in 5 minutes. Call Toll-Free Microsoft Support: 1-800-555-0199 immediately!',
    redFlags: [
      { id: 'rf-1', element: 'Loud alarm sound and countdown timer', explanation: 'Designed to scare users into calling fake tech support centers.' },
      { id: 'rf-2', element: 'Toll-free phone number inside browser popup', explanation: 'Microsoft, Apple, and Google never put phone numbers in virus popups.' }
    ],
    choices: [
      {
        id: 'c-1',
        text: 'Call the 1-800 number so the support technician can fix your PC.',
        isCorrect: false,
        feedback: '❌ DANGEROUS! Fake tech support callers will ask for remote access to your computer and charge hundreds of dollars for fake repairs.'
      },
      {
        id: 'c-2',
        text: 'Close the browser tab or open Task Manager to force close the browser.',
        isCorrect: true,
        feedback: '✅ SMART MOVE! This is just a malicious webpage designed to look like a system popup. Closing the browser eliminates it safely.'
      }
    ]
  }
];
