export const LOCATIONS = {
  jashanFarms: 'https://maps.google.com/?q=Jashan+Farms+Panvel',
} as const

export type LocationKey = keyof typeof LOCATIONS
export type FrameStyle = 'pooja' | 'haldi' | 'garba' | 'wedding'
export type SectionId = 'panvel'

export type InvitationEvent = {
  id: string
  section: SectionId
  title: string
  day: string
  dateLine: string
  time: string
  note?: string
  subEvents?: { time: string; name: string }[]
  description: string
  artwork: string
  frame: FrameStyle
}

export type SectionConfig = {
  id: SectionId
  heading: string
  subheading?: string
  headerLocation?: LocationKey
}

export const EVENTS: InvitationEvent[] = [
  {
    id: 'pooja',
    section: 'panvel',
    title: 'Mandap Muhurat & Mamera',
    day: '2 Feb',
    dateLine: 'Tuesday, 2 February 2027',
    time: '9:00 AM',
    description:
      'We begin with the Mandap Muhurat, as the mandap is blessed and our celebrations are set in motion. The Mamera follows, as our Mamas bring blessings , filled with love, tradition and joy.',
    artwork: '/images/event-pooja.png',
    frame: 'pooja',
  },
  {
    id: 'haldi',
    section: 'panvel',
    title: 'Haldi',
    day: '2 Feb',
    dateLine: 'Tuesday, 2 February 2027',
    time: '11:30 AM',
    description:
      'A joyful morning of turmeric and laughter, as family and friends shower us with love before the big day. Lunch will follow.',
    artwork: '/images/event-haldi.png',
    frame: 'haldi',
  },
  {
    id: 'garba',
    section: 'panvel',
    title: 'Garba Night',
    day: '2 Feb',
    dateLine: 'Tuesday, 2 February 2027',
    time: '6:30 PM',
    description:
      'Put on your brightest colours and your dancing shoes. An evening of garba and dandiya under twinkling lights, followed by dinner.',
    artwork: '/images/event-garba.png',
    frame: 'garba',
  },
  {
    id: 'wedding',
    section: 'panvel',
    title: 'The Wedding',
    day: '3 Feb',
    dateLine: 'Wednesday, 3 February 2027',
    time: '8:00 AM',
    note: 'Followed by lunch',
    subEvents: [
      { time: '8:00 AM', name: 'Baraat' },
      { time: '9:00 AM', name: 'Jaan Aagman' },
      { time: '11:00 AM', name: 'Hast Melap' },
    ],
    description:
      'The moment we have been waiting for. Join us as we take our vows surrounded by the people we love most.',
    artwork: '/images/event-wedding.png',
    frame: 'wedding',
  },
]

export const SECTIONS: SectionConfig[] = [
  {
    id: 'panvel',
    heading: 'At Jashan Farms, Panvel',
    subheading: 'Celebrations in the lap of nature',
    headerLocation: 'jashanFarms',
  },
]

export const COUPLE = {
  shortName: 'Himani & Parth',
  bride: {
    name: 'Himani Sanura',
    parents: 'Daughter of Smt. Hasmita & Shri. Hitendra Jamnadas Sanura',
  },
  groom: {
    name: 'Parth Umra',
    parents: 'Son of Smt. Jyoti & Shri. Jayant Ramanlal Umra',
  },
}

export const RSVP_DAYS = ['Both days', '2nd Feb', '3rd Feb'] as const

export type RsvpDay = (typeof RSVP_DAYS)[number]

export const RSVP_DAY_PHRASES: Record<RsvpDay, string> = {
  'Both days': 'both days',
  '2nd Feb': '2nd February',
  '3rd Feb': '3rd February',
}

export const RSVP_TEXT = {
  heading: 'Attending?',
  intro: 'Help us with your confirmation so we can make the right accommodations.',
  nameLabel: 'Your name',
  namePlaceholder: 'Enter your name',
  daysLabel: 'Days you will attend',
  daysPlaceholder: 'Select the days you will attend',
  submitLabel: 'Submit',
  submittingLabel: 'Sending',
  incompleteError: 'Please enter your name and select the days you will attend.',
  failureError: "We couldn't save your RSVP just now. Please try again.",
  thankYou: (name: string, daysPhrase: string) =>
    `Thank you, ${name}. We can't wait to celebrate with you on ${daysPhrase}.`,
  maxNameLength: 100,
} as const

export const INTRO_TEXT = {
  blessing: '|| Shree Ganeshaya Namah ||',
  togetherWith: 'Together with their families',
  closing: 'invite you to celebrate their wedding',
}
