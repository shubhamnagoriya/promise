import { APP_CONFIG } from './config';
import type { SoundKey } from './assets';

export interface ChaosLevelContent {
  level: 1 | 2 | 3 | 4 | 5;
  title: string;
  code: string;
  paragraphs: string[];
  buttonLabel: string;
  stickyNote: string;
  stampText: string;
  gifKey: string;
  soundKey: SoundKey;
  chaosIntensity: number;
}

export const CONTENT = {
  portal: {
    loadingSequence: [
      'Connecting to Ministry servers...',
      'Accessing confidential travel records...',
      'Checking previous promises...',
      'Warning: Multiple unfulfilled travel plans detected.',
      'Investigation portal ready.',
    ],
    salutation: `Dear ${APP_CONFIG.recipientName},`,
    headline: 'Summoned to an investigation nobody asked for.',
    welcome: `Welcome to the ${APP_CONFIG.organizationName}.`,
    buttonLabel: 'Enter the investigation',
    stamp: 'TOP SECRET // UNREQUESTED',
    stickyNote: 'Do not panic. Probably.',
  },

  newYear: {
    yearDisplay: String(APP_CONFIG.year),
    heading: `Happy New Year ${APP_CONFIG.year}!`,
    salutation: `Dear ${APP_CONFIG.recipientSalutation},`,
    paragraphs: [
      'The Ministry wishes you a year filled with happiness, success, good health, and a significantly improved track record of executing travel plans.',
      `May ${APP_CONFIG.year} be the year you finally acknowledge the geographical existence of ${APP_CONFIG.targetCity}.`,
    ],
    signOff: `Best wishes,\nThe ${APP_CONFIG.organizationName}`,
    buttonLabel: 'Thank you, Ministry',
    stickyNote: 'Yes, Indore is on the map!',
  },

  investigation: {
    stamp: 'CASE OPENED',
    meta: [
      { label: 'Case ID', value: APP_CONFIG.caseId },
      { label: 'Case', value: `The Missing ${APP_CONFIG.targetCity} Visit` },
      { label: 'Status', value: 'Pending' },
      { label: 'Priority', value: 'Unnecessarily High' },
    ],
    paragraphs: [
      `According to our highly unreliable database, you have mentioned visiting ${APP_CONFIG.targetCity} on multiple occasions.`,
      'Unfortunately, our records indicate that the actual number of visits remains at zero.',
      'The Ministry has therefore decided to investigate this fascinating statistical anomaly.',
    ],
    buttonLabel: 'Show me the evidence',
    stickyNote: 'Actual visits: 0.00 (verified twice)',
  },

  evidence: {
    departmentTitle: 'Evidence Department',
    stamp: 'VERIFIED EXHIBITS',
    exhibits: [
      {
        id: 'Exhibit A',
        quote: '"Pune trip me milte hai"',
        tag: 'GEOGRAPHICAL DETOUR',
        note: 'Plot twist: Pune is still not Indore.',
      },
      {
        id: 'Exhibit B',
        quote: '"Parents nhi maan rhe hai"',
        tag: 'PARENTAL VETO',
        note: 'Classic defense. Unbeaten in court.',
      },
      {
        id: 'Exhibit C',
        quote: '"Aap log hi aajao yaha parr"',
        tag: 'REVERSE UNO CARD',
        note: 'Attempted to flip the travel burden onto the Ministry.',
      },
      {
        id: 'Exhibit D',
        quote: '"Christmas ka plan ban rha hai"',
        tag: 'FESTIVE DEFLECTION',
        note: 'Status of said Christmas plan: still "ban rha hai".',
      },
    ],
    finalObservationLabel: 'Final Observation',
    finalObservation:
      'Remarkable consistency in communication.\nQuestionable consistency in execution.',
    buttonLabel: 'Okay, this is ridiculous',
  },

  mandate: {
    code: 'NATIONAL MANDATE // 2027',
    title: 'The Nation Wants One Promise',
    stampText: 'PAKKA WALA PROMISE',
    paragraphs: [
      'Good news: the Ministry is surprisingly flexible on logistics. You have full authority to pick the date, month, and mode of transport.',
      'However, the nation—along with our severely underpaid investigation team—demands one non-negotiable, pakka wala promise:',
    ],
    highlightBox: `Visit ${APP_CONFIG.targetCity} ASAP in ${APP_CONFIG.year}.`,
    stickyNote: 'Poha & jalebi reservation pending.',
    buttonLabel: 'Give me the final verdict',
  },

  chaosLevels: [
    {
      level: 1,
      title: 'Minor Discrepancy',
      code: 'ALERT-01',
      paragraphs: [
        'The Ministry has detected a small difference between promised visits and actual visits.',
        'Nothing serious. Just a little mathematical inconvenience.',
      ],
      buttonLabel: 'Continue investigation',
      stickyNote: 'Math is hard when the denominator is 0.',
      stampText: 'SLIGHTLY SUSPICIOUS',
      gifKey: 'chaos1',
      soundKey: 'chaos1',
      chaosIntensity: 1,
    },
    {
      level: 2,
      title: 'Advanced Analysis',
      code: 'ALERT-02',
      paragraphs: [
        'Our expert team has spent approximately 47 seconds analysing the situation.',
        'The results are concerning, mostly because nobody here understands mathematics.',
      ],
      buttonLabel: 'Use more brain cells',
      stickyNote: '47 seconds = 2 full Ministry workdays.',
      stampText: 'QUESTIONABLE DATA',
      gifKey: 'chaos2',
      soundKey: 'chaos2',
      chaosIntensity: 2,
    },
    {
      level: 3,
      title: 'Emotional Damage',
      code: 'ERROR-418',
      paragraphs: [
        'The Department of Travel Commitments has encountered an unexpected error.',
        'Our senior analyst has been placed on chai break.',
      ],
      buttonLabel: 'Fix the system',
      stickyNote: 'Adrak wali chai required immediately.',
      stampText: 'CHAI BREAK ACTIVE',
      gifKey: 'chaos3',
      soundKey: 'chaos3',
      chaosIntensity: 3,
    },
    {
      level: 4,
      title: 'System Malfunction',
      code: 'ERR_PAKKA_OVERFLOW',
      paragraphs: [
        'The Ministry\'s software can no longer process the phrase \'pakka aaungi.\'',
        'Please avoid using this phrase until further notice.',
      ],
      buttonLabel: 'Oh no, what now?',
      stickyNote: 'Warning: Buffer overflow on "pakka".',
      stampText: 'PARSER CRASHED',
      gifKey: 'chaos4',
      soundKey: 'chaos4',
      chaosIntensity: 4,
    },
    {
      level: 5,
      title: 'Total Chaos',
      code: 'DEFCON-POHA',
      paragraphs: [
        'CRITICAL SYSTEM FAILURE',
        'The Ministry has officially exhausted its budget, patience, and remaining brain cells.',
        'The entire investigation team has gone for poha and jalebi.',
        'Only one question remains.',
      ],
      buttonLabel: 'Give me the final verdict',
      stickyNote: 'Extra sev & jeeravan requested.',
      stampText: 'TOTAL CHAOS',
      gifKey: 'chaos5',
      soundKey: 'chaos5',
      chaosIntensity: 5,
    },
  ] as ChaosLevelContent[],

  verdict: {
    heading: 'Final Verdict',
    stamp: 'OFFICIAL STATEMENT REQUIRED',
    paragraphs: [
      'After an extensive investigation involving absolutely no qualified professionals, the Ministry requires your official statement regarding the pending Indore visit.',
      `Will you finally fulfil your promise and visit ${APP_CONFIG.targetCity} in ${APP_CONFIG.year}?`,
    ],
    acceptButton: 'Promise will be fulfilled',
    rejectButton: 'Better luck next time',
    stickyNote: 'Choose wisely. The stamps are watching.',
    rejectionStages: [
      {
        heading: `Will you finally fulfil your promise and visit ${APP_CONFIG.targetCity} in ${APP_CONFIG.year}?`,
        buttonLabel: 'Better luck next time',
        gifKey: 'verdict0',
        note: 'Choose wisely. The stamps are watching.',
      },
      {
        heading: "Developer's patience is sweating. Are you sure about this?",
        buttonLabel: 'I will try, not confirmed',
        gifKey: 'verdict1',
        note: 'Developer confidence dropping...',
      },
      {
        heading: "Developer's last brain cell is malfunctioning. Reconsider?",
        buttonLabel: 'I have other priorities',
        gifKey: 'verdict2',
        note: 'Chai levels critically low...',
      },
      {
        heading: 'Developer has officially collapsed on the floor. Final answer?',
        buttonLabel: "Don't dare to convince me",
        gifKey: 'verdict3',
        note: 'All rejection levels seen. Approval unlocked!',
      },
    ],
  },

  rejection: {
    heading: 'Postponement Desk',
    stamp: 'EXCUSE LOGGED',
    messages: [
      'Application received. Your expertise in postponement has been officially recognized.',
      'The Ministry is impressed by your commitment to avoiding commitment.',
      'Congratulations! Your certificate in Advanced Travel Postponement is ready.',
      'Even the Ministry\'s rejection department has gone on leave.',
    ],
    reconsiderButton: 'Reconsider my application',
    closeButton: 'Close the case for now',
    stickyNote: 'Certificate #404-SOON issued.',
  },

  accepted: {
    heading: 'Official Statement Accepted!',
    stamp: 'APPROVED // 2027',
    paragraphs: [
      'Congratulations! You have successfully cleared the preliminary round.',
      'One final verification is required.',
      'Call the person responsible for wasting his time building this website and say exactly:',
    ],
    exactPhrase: '"Promise will be fulfilled."',
    postScript: [
      'Nothing more. Nothing less.',
      'No elaborate Blinkit-style apology email required.',
    ],
    callButton: 'Call the developer',
    completeButton: 'Verification completed',
    stickyNote: 'No take-backs once spoken aloud.',
    certificate: {
      title: 'Certificate of Promise',
      organization: APP_CONFIG.organizationName,
      caseId: APP_CONFIG.caseId,
      text: `This certifies that the concerned individual has officially agreed to fulfil the long-pending ${APP_CONFIG.targetCity} visit.`,
      status: 'Promise Accepted',
      stampText: 'OFFICIALLY LOGGED',
      signatureLabel: `${APP_CONFIG.creatorName} • MPP`,
    },
  },

  closed: {
    heading: 'CASE CLOSED',
    subheading: 'Investigation successfully concluded.',
    stamp: 'CASE ARCHIVED',
    paragraphs: [
      'Thank you for participating in this unnecessarily elaborate experience.',
      `See you in ${APP_CONFIG.targetCity}.`,
      `Happy New Year ${APP_CONFIG.year}!`,
    ],
    signOff: `Best regards,\n${APP_CONFIG.departmentName}`,
    shutdownMessages: [
      `Archiving dossier ${APP_CONFIG.caseId}...`,
      'Powering down Ministry servers...',
      'Clearing evidence locker...',
    ],
    closedMessage: 'Portal closed. You may close this tab.',
    restartButton: 'Re-open Investigation Portal',
  },
};
