/* =====================================================================
   MESSAGES  (owner: Dharmin)
   The 10 emails and login pages in the game. Every company, address
   and link here is made up.

   To add or change a message, copy one object and edit it. Fields:

     id          short unique name, used in the results CSV
     type        'email' or 'login'
     phishing    true if it's a scam, false if it's real
     lesson      the one-line takeaway shown after answering

   Email fields:
     fromName, fromAddress, avatar (2 letters), avatarColor
     time        shown like an email client, e.g. '9:41 AM'
     subject, greeting, body (a list of paragraphs), signoff
     button + link   optional: a button and where it really goes
     attachment      optional: a file name

   Login page fields:
     url, secure (true shows a lock, false shows "Not secure")
     tabTitle, brand, brandColor, heading, text, fields (list), button, footer

   clues:  which parts to mark on the message, and what to say.
           Allowed keys: from, subject, greeting, body, link, attachment,
           url, page, fields. The game numbers them from top to bottom on screen.

   Write {name} anywhere and it becomes the player's first name.
   ===================================================================== */

const MESSAGES = [
  {
    id: 'bank-kyc', type: 'email', phishing: true,
    fromName: 'Banyan Bank Security', fromAddress: 'alerts@banyan-bank-secure.co',
    avatar: 'BB', avatarColor: '#0b5d3b', time: '7:02 AM',
    subject: 'URGENT: Your account will be blocked in 24 hours',
    greeting: 'Dear Customer,',
    body: [
      'We noticed unusual activity on your account.',
      'To avoid suspension, you must update your KYC details within 24 hours.'
    ],
    button: 'Update KYC now', link: 'http://banyan-bank-secure.co/kyc-update',
    signoff: 'Banyan Bank Security Team',
    lesson: "Read the sender's actual address. Banks don't threaten to block you by email.",
    clues: {
      from: "The address ends in banyan-bank-secure.co. The bank's real website is banyanbank.in. Extra words like \"secure\" are a common trick.",
      subject: 'It rushes and scares you ("URGENT", "blocked in 24 hours") so you act before you think.',
      greeting: '"Dear Customer" instead of your name. Your real bank knows your name.',
      link: "The button leads to banyan-bank-secure.co, not the bank's real site."
    }
  },
  {
    id: 'parcel-delivery', type: 'email', phishing: false,
    fromName: 'Parcelwala', fromAddress: 'updates@parcelwala.in',
    avatar: 'PW', avatarColor: '#6b3fa0', time: '8:15 AM',
    subject: 'Your order PW48213 is out for delivery',
    greeting: 'Hi {name},',
    body: [
      'Your parcel from Kaagaz Stationery arrives today between 2 and 5 pm.',
      'You can track it in the Parcelwala app, or with the button below.'
    ],
    button: 'Track parcel', link: 'https://parcelwala.in/track/PW48213',
    signoff: 'Team Parcelwala',
    lesson: 'Not every button is a trap. Check where it goes, and if it is the real site, you are fine.',
    clues: {
      from: "The address ends in parcelwala.in, the company's real website.",
      greeting: 'It greets you by your real name.',
      body: "It mentions an order you'd recognise, and asks for no password, payment or details.",
      link: 'The button goes to parcelwala.in, the real website. Checking before you tap is exactly the right habit.'
    }
  },
  {
    id: 'stream-payment', type: 'login', phishing: true,
    url: 'http://reelnook-account.help/login', secure: false,
    tabTitle: 'ReelNook: Update payment', brand: 'ReelNook', brandColor: '#b3261e',
    heading: 'Your payment failed', text: 'Log in and update your card within 12 hours to keep watching.',
    fields: ['Email', 'Password', 'Card number', 'CVV'], button: 'Update and continue',
    lesson: 'A login page that also wants your card details is a big red flag.',
    clues: {
      url: 'The address is reelnook-account.help, not reelnook.com. The browser also says "Not secure".',
      page: 'A payment problem with a 12-hour deadline is a classic way to make you hurry.',
      fields: 'A real login page never asks for your card number and CVV along with your password.'
    }
  },
  {
    id: 'hr-attachment', type: 'email', phishing: true,
    fromName: 'HR Team', fromAddress: 'hr@workmate-payroll.info',
    avatar: 'HR', avatarColor: '#8a5a00', time: '10:30 AM',
    subject: 'Salary revision letter: action required',
    greeting: 'Hello,',
    body: [
      'Please find your revised salary letter attached.',
      'Open the file and click "Enable editing" and then "Enable content" to view it.'
    ],
    attachment: 'Salary_Revision_2026.docm',
    signoff: 'HR Department',
    lesson: 'Be careful with surprise attachments, especially ones that ask you to "Enable content".',
    clues: {
      from: "HR emails come from your own company's address, not an outside site like workmate-payroll.info.",
      subject: "Good news about money makes people click without thinking. That's the bait.",
      attachment: 'A .docm file can hide small programs called macros. Normal letters come as .pdf or .docx.',
      body: '"Enable content" gives a harmful file permission to run on your computer.'
    }
  },
  {
    id: 'bank-login', type: 'login', phishing: false,
    url: 'https://accounts.banyanbank.in/login', secure: true,
    tabTitle: 'Banyan Bank: Net banking', brand: 'Banyan Bank', brandColor: '#0b5d3b',
    heading: 'Log in to net banking', text: 'Welcome back. Enter your customer ID and password.',
    fields: ['Customer ID', 'Password'], button: 'Log in',
    footer: 'We will never ask for your OTP or PIN on this page.',
    lesson: 'The real website is the part just before the first single slash.',
    clues: {
      url: "The website is banyanbank.in, the bank's real site, using https.",
      page: 'Calm wording, with no deadline and no threat.',
      fields: 'It asks only for your ID and password. Nothing extra like a card number or OTP.'
    }
  },
  {
    id: 'wallet-receipt', type: 'email', phishing: false,
    fromName: 'Rokda Pay', fromAddress: 'no-reply@rokdapay.in',
    avatar: 'RP', avatarColor: '#0f4c5c', time: 'Yesterday',
    subject: 'You paid ₹240 to Spice Route Kitchen',
    greeting: 'Hi {name},',
    body: [
      'Payment successful. Transaction ID: 5821 4407 9913.',
      "Didn't make this payment? Open the Rokda Pay app and go to Help. Don't reply to this email."
    ],
    signoff: 'Rokda Pay',
    lesson: 'Real companies send you to their app for help, not to a link that asks you to log in.',
    clues: {
      from: "The address ends in rokdapay.in, the app's real website.",
      subject: 'A receipt for something you really bought, with the exact amount.',
      body: 'For help it sends you to the app, instead of giving you a link to log in.'
    }
  },
  {
    id: 'wallet-cashback', type: 'email', phishing: true,
    fromName: 'Rokda Pay Rewards', fromAddress: 'rewards@r0kdapay.in',
    avatar: 'RP', avatarColor: '#0f4c5c', time: 'Yesterday',
    subject: 'Congratulations! ₹5,000 cashback is waiting for you',
    greeting: 'Dear Lucky Winner,',
    body: [
      'You have been selected for a special cashback offer.',
      'Claim within 2 hours by entering your UPI PIN on the next page.'
    ],
    button: 'Claim ₹5,000', link: 'http://r0kdapay.in/claim',
    signoff: 'Rokda Pay Rewards',
    lesson: 'You never need a PIN to receive money. A PIN only sends money out.',
    clues: {
      from: 'Look closely: r0kdapay.in has a zero instead of the letter o. The real site is rokdapay.in.',
      subject: "Free money you weren't expecting is almost always a trap.",
      body: 'It asks for your UPI PIN, and gives you only 2 hours.',
      link: 'The button leads to r0kdapay.in, the look-alike address.'
    }
  },
  {
    id: 'docs-share', type: 'login', phishing: true,
    url: 'https://luminadocs.com.secure-share.net/view', secure: true,
    tabTitle: 'Lumina Docs: Sign in', brand: 'Lumina Docs', brandColor: '#2f5bd3',
    heading: 'Your manager shared "Q4 bonus list" with you', text: 'Sign in to view the document.',
    fields: ['Work email', 'Password'], button: 'Sign in',
    lesson: 'A lock only means the connection is private. It does not mean the site is honest.',
    clues: {
      url: 'The real website is the part just before the first single slash: secure-share.net. "luminadocs.com" at the start is a disguise.',
      page: 'A secret "bonus list" makes you curious, so you want to sign in fast.',
      fields: 'The form looks normal, but anything you type here goes to secure-share.net, not Lumina Docs.'
    }
  },
  {
    id: 'rail-booking', type: 'email', phishing: false,
    fromName: 'Wayfarer Rail', fromAddress: 'tickets@wayfarerrail.in',
    avatar: 'WR', avatarColor: '#1f5f8b', time: 'Mon',
    subject: 'Booking confirmed: Mumbai to Pune, 14 Dec',
    greeting: 'Hi {name},',
    body: [
      'Your ticket is confirmed. PNR 482 1907 365, Coach C2, Seat 34.',
      'You can find it in the Wayfarer Rail app under My trips.'
    ],
    signoff: 'Wayfarer Rail',
    lesson: 'Real confirmations match something you did, and ask for nothing back.',
    clues: {
      from: 'The address ends in wayfarerrail.in, the real website.',
      subject: 'It matches a trip you booked, with exact details.',
      body: 'It gives you information and asks for nothing back.'
    }
  },
  {
    id: 'docs-alert', type: 'email', phishing: false,
    fromName: 'Lumina Docs', fromAddress: 'no-reply@luminadocs.com',
    avatar: 'LD', avatarColor: '#2f5bd3', time: 'Sun',
    subject: 'New sign-in on a Windows laptop',
    greeting: 'Hi {name},',
    body: [
      'Someone signed in to your account on a Windows laptop on 8 Dec at 10:42 am.',
      "If this was you, you don't need to do anything. If it wasn't, open luminadocs.com yourself and change your password."
    ],
    signoff: 'Lumina Docs',
    lesson: "Real security alerts tell you to go to the site yourself. They don't hand you a login link.",
    clues: {
      from: 'The address ends in luminadocs.com, the real website.',
      subject: "Real alerts can sound worrying too. The difference: they don't rush you or ask for your password.",
      body: 'It tells you to open the website yourself instead of clicking a link.'
    }
  }
];
