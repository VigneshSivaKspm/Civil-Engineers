/**
 * Centralised Brand & Demonstration Configuration for LEO Civil Engineers
 * All components reference this single source of truth.
 */

export const BRAND_CONFIG = {
  businessName: 'LEO Civil Engineers',
  shortMark: 'LEO',
  supportingLabel: 'ENGINEERING CONSULTANTS',
  tagline: 'Engineering Precision. Building Confidence.',
  industry: 'Civil Engineering, Structural Engineering, Technical Consultancy & Infrastructure Planning',
  market: 'Tamil Nadu, India',

  logo: {
    localPath: '/assets/branding/logo.png',
    officialUrl: 'https://www.legendaryone.in/logo.png',
    alt: 'LEO Civil Engineers official brand mark',
  },

  contact: {
    phoneDisplay: '+91 XXXXX XXXXX',
    emailDisplay: 'hello@leocivilengineers.example',
    officeLocation: 'Coimbatore, Tamil Nadu, India',
    addressNote: 'Full office address to be provided by the client.',
    hours: [
      { days: 'Monday – Saturday', time: '9:00 AM – 6:00 PM' },
      { days: 'Sunday', time: 'By Appointment' },
    ],
  },

  serviceLocations: [
    'Coimbatore',
    'Chennai',
    'Erode',
    'Salem',
    'Tiruppur',
    'Madurai',
    'Trichy',
    'Hosur',
    'Karur',
    'Gobichettipalayam',
  ],

  navigationLinks: [
    { id: 'home', label: 'Home', refCode: '01' },
    { id: 'expertise', label: 'Expertise', refCode: '03' },
    { id: 'case-studies', label: 'Case Studies', refCode: '06' },
    { id: 'our-approach', label: 'Our Approach', refCode: '11' },
    { id: 'about', label: 'About', refCode: '02' },
    { id: 'contact', label: 'Contact', refCode: '18' },
  ],

  referenceStrip: 'STRUCTURAL • CIVIL • GEOTECHNICAL • INFRASTRUCTURE',

  demonstration: {
    isDemo: true,
    documentLabel: 'DOCUMENT TYPE: WEBSITE DEMONSTRATION',
    footerNotice:
      'LEO Civil Engineers is a fictional civil engineering consultancy website created for portfolio and demonstration purposes. All case studies, project information, statistics, professional profiles, testimonials, diagrams and contact details are illustrative. Nothing displayed constitutes professional engineering advice, certified documentation or construction-ready design.',
    watermarkText: 'ILLUSTRATIVE DEMO — NOT FOR PROFESSIONAL USE',
  },

  developer: {
    prefix: 'Crafted By',
    name: 'Legendary One',
    url: 'https://www.legendaryone.in/',
  },
};
