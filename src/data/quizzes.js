/* Interactive Quizzes Dataset with Detailed Explanations */

export const QUIZZES = {
  passwords: [
    {
      id: 'q-pass-1',
      question: 'Which of the following passwords is the strongest against modern computer cracking attacks?',
      options: [
        {
          id: 'opt-1',
          text: 'P@ssw0rd123!',
          isCorrect: false,
          explanation: 'Incorrect. While it contains special characters and numbers, 8-12 character passwords using common words ("Password") are indexed in dictionary attack lists and guessed in seconds.'
        },
        {
          id: 'opt-2',
          text: 'purple-elephant-dancing-tacos',
          isCorrect: true,
          explanation: 'Correct! This 29-character passphrase is long, memorable, and virtually impossible for computers to brute-force crack because of its exponential length.'
        },
        {
          id: 'opt-3',
          text: 'MyDogName2023',
          isCorrect: false,
          explanation: 'Incorrect. Personal details like dog names and current years are easy to guess or scrape from your public social media profiles.'
        }
      ]
    },
    {
      id: 'q-pass-2',
      question: 'What is the main advantage of using a dedicated Password Manager?',
      options: [
        {
          id: 'opt-1',
          text: 'It allows you to use one simple password for every website you visit.',
          isCorrect: false,
          explanation: 'Incorrect! Reusing the same password across multiple sites is very dangerous. If one site has a breach, hackers will unlock all your accounts.'
        },
        {
          id: 'opt-2',
          text: 'It generates and stores unique, complex passwords for all your accounts so you only have to remember one master passphrase.',
          isCorrect: true,
          explanation: 'Correct! A password manager securely encrypts your unique passwords so you do not have to memorize them or write them down.'
        },
        {
          id: 'opt-3',
          text: 'It automatically deletes your accounts after 30 days.',
          isCorrect: false,
          explanation: 'Incorrect. Password managers protect and store credentials; they do not delete accounts.'
        }
      ]
    }
  ],
  privacy: [
    {
      id: 'q-priv-1',
      question: 'A mobile calculator app asks for access to your Contacts, Camera, and Microphone. What should you do?',
      options: [
        {
          id: 'opt-1',
          text: 'Grant all permissions so the app runs smoothly.',
          isCorrect: false,
          explanation: 'Incorrect. A calculator app has no legitimate reason to read your contacts or access your camera.'
        },
        {
          id: 'opt-2',
          text: 'Deny these permissions. If the app refuses to work without them, uninstall it and find a trustworthy alternative.',
          isCorrect: true,
          explanation: 'Correct! Excessive permission requests are a red flag for spyware or data harvesting.'
        }
      ]
    }
  ],
  scams: [
    {
      id: 'q-scam-1',
      question: 'You receive an email claiming you won $5,000 in a contest you never entered, but you must pay a $50 processing fee first. What is happening?',
      options: [
        {
          id: 'opt-1',
          text: 'It is an advance-fee scam. Legitimate prizes never require you to pay upfront fees to claim money.',
          isCorrect: true,
          explanation: 'Correct! Demanding upfront payment to receive a prize or grant is a classic scam tactic.'
        },
        {
          id: 'opt-2',
          text: 'It is a legitimate promotion because $50 is a small fee compared to $5,000.',
          isCorrect: false,
          explanation: 'Incorrect. Once you pay the $50, the scammer will vanish or demand even more fees.'
        }
      ]
    }
  ],
  phishing: [
    {
      id: 'q-phish-1',
      question: 'You get a text saying: "Your bank account #4920 is suspended. Click http://bit.ly/bank-fix to verify". What should you do?',
      options: [
        {
          id: 'opt-1',
          text: 'Click the link immediately to prevent your account from being locked.',
          isCorrect: false,
          explanation: 'Incorrect! This is a smishing attack using artificial urgency and shortened links to steal login credentials.'
        },
        {
          id: 'opt-2',
          text: 'Do not click the link. Open your bank app or official website independently to check your account status.',
          isCorrect: true,
          explanation: 'Correct! Never trust unexpected text messages with urgent call-to-action links.'
        }
      ]
    }
  ],
  'suspicious-sites': [
    {
      id: 'q-site-1',
      question: 'Look at this web address: `http://paypal.com.secure-login-portal.xyz/verify`. Who is the true owner of this website?',
      options: [
        {
          id: 'opt-1',
          text: 'PayPal Inc.',
          isCorrect: false,
          explanation: 'Incorrect! "paypal.com" is placed in a subdomain trick. The actual owner domain is always right before the final extension (`.xyz`).'
        },
        {
          id: 'opt-2',
          text: 'secure-login-portal.xyz',
          isCorrect: true,
          explanation: 'Correct! The domain owner is `secure-login-portal.xyz`, a fake site pretending to be PayPal.'
        }
      ]
    }
  ],
  misinformation: [
    {
      id: 'q-mis-1',
      question: 'What does the "S" stand for in the SIFT fact-checking method?',
      options: [
        {
          id: 'opt-1',
          text: 'Share immediately with friends.',
          isCorrect: false,
          explanation: 'Incorrect! Sharing unverified news spreads misinformation.'
        },
        {
          id: 'opt-2',
          text: 'Stop and pause before reacting or sharing.',
          isCorrect: true,
          explanation: 'Correct! Stopping gives you time to evaluate the claim before spreading it.'
        }
      ]
    }
  ],
  'social-media': [
    {
      id: 'q-soc-1',
      question: 'Why can "fun" social media surveys (e.g. "What was your first car model?") be risky?',
      options: [
        {
          id: 'opt-1',
          text: 'They often collect answers to security questions used by banks and email providers.',
          isCorrect: true,
          explanation: 'Correct! Scammers use public survey posts to collect security answers for account recovery hijacking.'
        },
        {
          id: 'opt-2',
          text: 'They install viruses on your phone automatically.',
          isCorrect: false,
          explanation: 'Incorrect. The primary risk is social engineering data harvesting.'
        }
      ]
    }
  ],
  'safe-browsing': [
    {
      id: 'q-browse-1',
      question: 'Why should you avoid accessing your online bank account on an open coffee shop Wi-Fi without a VPN?',
      options: [
        {
          id: 'opt-1',
          text: 'Open public Wi-Fi networks can be unencrypted or spoofed by hackers to eavesdrop on unencrypted network traffic.',
          isCorrect: true,
          explanation: 'Correct! Anyone on the same open network could potentially capture unencrypted data or redirect you to fake pages.'
        },
        {
          id: 'opt-2',
          text: 'Coffee shop Wi-Fi makes your phone battery drain twice as fast.',
          isCorrect: false,
          explanation: 'Incorrect. The risk is network security, not battery drain.'
        }
      ]
    }
  ],
  'digital-literacy': [
    {
      id: 'q-lit-1',
      question: 'What is the primary security benefit of keeping your computer and phone operating systems updated?',
      options: [
        {
          id: 'opt-1',
          text: 'It patches newly discovered security vulnerabilities before hackers can exploit them.',
          isCorrect: true,
          explanation: 'Correct! System updates fix security bugs that malware uses to infect devices.'
        },
        {
          id: 'opt-2',
          text: 'It makes your screen display 4K resolution.',
          isCorrect: false,
          explanation: 'Incorrect. Updates fix bugs and security flaws; they do not change hardware specs.'
        }
      ]
    }
  ]
};
