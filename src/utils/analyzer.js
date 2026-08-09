/* Heuristic Scam & Phishing Analyzer Engine */

export const analyzeTextOrUrl = (input) => {
  if (!input || !input.trim()) {
    return {
      score: 0,
      riskLevel: 'SAFE',
      type: 'MESSAGE',
      detectedFlags: [],
      recommendation: 'Enter a message, email body, or website link above to analyze its safety risks.'
    };
  }

  const text = input.trim().toLowerCase();
  const rawInput = input.trim();
  const isUrl = /^https?:\/\//i.test(rawInput) || /^www\./i.test(rawInput) || /\.[a-z]{2,}$/i.test(rawInput);

  let riskScore = 0;
  const detectedFlags = [];

  if (isUrl) {
    // URL Analysis Rules
    if (!rawInput.startsWith('https://')) {
      riskScore += 25;
      detectedFlags.push({
        title: 'Unencrypted Connection (No HTTPS)',
        severity: 'HIGH',
        category: 'Security Protocol',
        description: 'This website URL does not use secure HTTPS encryption. Data entered on this site could be intercepted.'
      });
    }

    if (/\.(xyz|top|work|click|country|gq|ml|cf|tk|monster|fun|zip|mov)$/i.test(rawInput)) {
      riskScore += 35;
      detectedFlags.push({
        title: 'High-Risk Domain Extension',
        severity: 'HIGH',
        category: 'Domain Reputation',
        description: 'Uses a domain extension frequently associated with low-cost scam sites and phishing domains.'
      });
    }

    if (/(\d{1,3}\.){3}\d{1,3}/.test(rawInput)) {
      riskScore += 45;
      detectedFlags.push({
        title: 'Raw IP Address Hostname',
        severity: 'HIGH',
        category: 'Host Anomaly',
        description: 'Websites using a numerical IP address instead of a recognized brand domain name are suspicious.'
      });
    }

    if (/(bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|rb\.gy|cutt\.ly|ow\.ly)/i.test(rawInput)) {
      riskScore += 30;
      detectedFlags.push({
        title: 'Shortened URL (Hidden Destination)',
        severity: 'MEDIUM',
        category: 'Link Obfuscation',
        description: 'URL shorteners hide the real destination. Scammers use them to disguise malicious websites.'
      });
    }

    if (/(paypal|amazon|netflix|apple|google|microsoft|chase|wellsfargo|bankofamerica|fedex|usps|dhl|support|login|verify|account|security)-/i.test(rawInput) ||
        /-(paypal|amazon|netflix|apple|google|microsoft|chase|wellsfargo|bankofamerica|fedex|usps|dhl|support|login|verify|account|security)\./i.test(rawInput)) {
      riskScore += 40;
      detectedFlags.push({
        title: 'Spoofed Brand Name Domain (Typosquatting)',
        severity: 'HIGH',
        category: 'Impersonation',
        description: 'Combines a famous brand name with extra words or hyphens (e.g. paypal-security-update.com) to impersonate a legitimate service.'
      });
    }
  }

  // Text / Message Body Analysis Rules
  const urgencyKeywords = [
    { pattern: /urgent|immediately|within 24 hours|account suspended|police|legal action|warrant|tax fraud|deactivated|final notice|emergency/i, title: 'Artificial Urgency & Fear Pressure', points: 30, desc: 'Scammers create panic so you act before thinking carefully.' },
    { pattern: /you won|winner|congratulations|\$1,000|\$10,000|lottery|gift card|free prize|unclaimed funds|crypto windfall/i, title: 'Unrealistic Financial Prize Bait', points: 35, desc: 'Offers of unexpected large sums of money or free expensive prizes are almost always scams.' },
    { pattern: /verify your account|confirm your password|enter your ssn|social security|pin number|bank details|otp code|2fa code/i, title: 'Sensitive Credentials Harvesting', points: 40, desc: 'Legitimate organizations never ask for your password, PIN, or 2FA codes via email or text.' },
    { pattern: /dear customer|dear user|valued client|dear sir\/madam/i, title: 'Generic Non-Personal Greeting', points: 15, desc: 'Official communications from your bank or provider usually address you by your actual full name.' },
    { pattern: /click here|click link|tap below|update payment|claim now|download attached/i, title: 'High-Pressure Call to Action', points: 20, desc: 'Directs you to click an external link to resolve an urgent problem.' }
  ];

  urgencyKeywords.forEach(rule => {
    if (rule.pattern.test(text)) {
      riskScore += rule.points;
      detectedFlags.push({
        title: rule.title,
        severity: rule.points >= 30 ? 'HIGH' : 'MEDIUM',
        category: 'Message Content',
        description: rule.desc
      });
    }
  });

  // Calculate final normalized risk level
  riskScore = Math.min(100, riskScore);

  let riskLevel = 'SAFE';
  let recommendation = '';

  if (riskScore >= 60) {
    riskLevel = 'HIGH_RISK';
    recommendation = '🚨 HIGH RISK WARNING: This message or URL shows multiple strong warning signs of a scam or phishing attempt. Do NOT click any links, download attachments, or share personal information. Block the sender immediately.';
  } else if (riskScore >= 25) {
    riskLevel = 'SUSPICIOUS';
    recommendation = '⚠️ CAUTION: This content contains suspicious elements. Verify the sender independently through an official website or customer service phone number before taking any action.';
  } else {
    riskLevel = 'SAFE';
    recommendation = '✅ LOW RISK: No obvious high-risk scam triggers were detected. However, always exercise good digital hygiene and never share passwords or sensitive credentials.';
  }

  return {
    score: riskScore,
    riskLevel,
    type: isUrl ? 'URL' : 'MESSAGE',
    detectedFlags,
    recommendation
  };
};
