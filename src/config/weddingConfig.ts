export interface WeddingFunctionItem {
  id: string;
  number: string;
  name: string;
  displayTitle: string;
  dateGroup: string;
  date: string;
  time: string;
  specialNote?: string;
  venue: string;
  venueAddressLine: string;
  city: string;
  address: string;
  mapsUrl: string;
  description: string;
  image: string;
  theme: 'gold' | 'saffron' | 'navy' | 'maroon' | 'divine';
}

export interface GallerySlot {
  id: string;
  romanNumeral: string;
  title: string;
  caption: string;
  dateLabel: string;
  /** Replace with actual bride & groom photograph URL or leave empty for the embossed royal placeholder frame */
  imageUrl?: string;
  /** Optional focal point for object-cover cropping (e.g. '76% 55%') */
  objectPosition?: string;
  aspect: 'portrait' | 'landscape';
}

export interface WeddingConfig {
  intro: {
    /** Actual uploaded Mahadev temple cinematic MP4 intro video */
    videoSrc: string;
    invocationSanskrit: string;
    welcomeLead: string;
    groomFirstName: string;
    brideFirstName: string;
    weddingDateDisplay: string;
    weddingLocationDisplay: string;
    scrollLabel: string;
  };
  brand: {
    studioName: string;
    creditLine: string;
    projectTitle: string;
    phoneDisplay: string;
    phoneHref: string;
  };
  couple: {
    groomFirstName: string;
    brideFirstName: string;
    monogram: string;
    weddingDateDisplay: string;
    weddingDay: string;
    weddingMonthShort: string;
    weddingYear: string;
    weddingIsoDate: string;
    city: string;
    state: string;
    country: string;
    locationDisplay: string;
    fullLocationDisplay: string;
    primaryVenue: string;
    primaryVenueStreet: string;
    primaryVenueCityLine: string;
    primaryVenueAddress: string;
    primaryVenueMapsUrl: string;
  };
  families: {
    groom: {
      roleLabel: string;
      parents: string;
      grandparents: string;
    };
    bride: {
      roleLabel: string;
      parents: string;
      grandparents: string;
    };
  };
  compliments: {
    heading: string;
    names: string[];
    specialInvitationHeading: string;
    specialInvitationName: string;
  };
  ceremonialDetails: {
    baraat: {
      title: string;
      lead: string;
      detail: string;
    };
    mamera: {
      title: string;
      lead: string;
      detail: string;
    };
  };
  rsvp: {
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappMessage: string;
  };
  copy: {
    invocationSanskrit: string;
    outerCardLead: string;
    outerCardSubtext: string;
    outerCardBlessing: string;
    welcomeLead: string;
    storyHeading: string;
    storyParagraphs: string[];
    presenceHeading: string;
    presenceParagraphs: string[];
    guestNoteHeading: string;
    guestNoteBlocks: Array<{
      heading: string;
      body: string;
    }>;
    closingBlessing: string;
  };
  assets: {
    ganeshaEmblem: string;
    welcomePalace: string;
    shivaHand: string;
    parvatiHand: string;
    storyMandap: string;
    yourPresencePalace: string;
    finalPalaceNight: string;
    ganeshPujan: string;
    mehendi: string;
    haldiMela: string;
    sangeetNight: string;
    weddingChapter: string;
    receptionPalace: string;
    shivaParvatiKailash: string;
    kailashIvoryBackdrop: string;
  };
  functions: WeddingFunctionItem[];
  gallery: {
    kicker: string;
    heading: string;
    subtitle: string;
    slots: GallerySlot[];
  };
  music: {
    /** Optional custom audio file URL (.mp3/.ogg). If empty, plays the built-in spiritual Indian flute & temple bell ambient soundscape. */
    src: string;
    title: string;
  };
}

const buildMapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const VENUE_NAME = 'SHRI VALLABHA MARRIAGE GARDEN';
const VENUE_DISPLAY = 'Shri Vallabha Marriage Garden';
const VENUE_STREET = 'Diversion Road,';
const VENUE_CITY_LINE = 'Khargone, Madhya Pradesh, India.';
const VENUE_FULL_ADDRESS =
  'Shri Vallabha Marriage Garden, Diversion Road, Khargone, Madhya Pradesh, India';
const VENUE_MAPS_URL = buildMapsUrl(VENUE_FULL_ADDRESS);

export const weddingConfig: WeddingConfig = {
  intro: {
    videoSrc:
      './assets/aistudio/From_Klickpin.com-_Beautiful_growth_mindset_ideas_for_daily_inspiration_with_charm_and_practical_value_for_daily_inspir-pin-id-827817975301020510sss_2bf13b6f.mp4',
    invocationSanskrit: '॥ श्री गणेशाय नमः ॥',
    welcomeLead: 'Together with their families',
    groomFirstName: 'MADHUR',
    brideFirstName: 'KHUSHI',
    weddingDateDisplay: '27 DECEMBER 2026',
    weddingLocationDisplay: 'KHARGONE, MADHYA PRADESH',
    scrollLabel: 'SCROLL TO EXPLORE',
  },
  brand: {
    studioName: 'SOMAY DESIGN',
    creditLine: 'DESIGNED WITH LOVE',
    projectTitle: 'DIVINE UNION',
    phoneDisplay: '+91 8120004090',
    phoneHref: 'tel:+918120004090',
  },
  couple: {
    groomFirstName: 'MADHUR',
    brideFirstName: 'KHUSHI',
    monogram: 'M & K',
    weddingDateDisplay: '27 DECEMBER 2026',
    weddingDay: '27',
    weddingMonthShort: 'DEC',
    weddingYear: '2026',
    weddingIsoDate: '2026-12-27T18:45:00+05:30',
    city: 'KHARGONE',
    state: 'MADHYA PRADESH',
    country: 'INDIA',
    locationDisplay: 'KHARGONE, MADHYA PRADESH',
    fullLocationDisplay: 'KHARGONE, MADHYA PRADESH, INDIA',
    primaryVenue: VENUE_NAME,
    primaryVenueStreet: VENUE_STREET,
    primaryVenueCityLine: VENUE_CITY_LINE,
    primaryVenueAddress: VENUE_FULL_ADDRESS,
    primaryVenueMapsUrl: VENUE_MAPS_URL,
  },
  families: {
    groom: {
      roleLabel: 'THE GROOM',
      parents: 'Shri Purushottam Mahajan & Smt. Rani Mahajan',
      grandparents: 'Shri Ramchandra Mahajan & Smt. Lakshmibai Mahajan',
    },
    bride: {
      roleLabel: 'THE BRIDE',
      parents: 'Shri Shashikant Ji Mahajan & Smt. Alka Mahajan',
      grandparents: 'Shri Radhakrishna Ji Mahajan & Smt. Indurani Mahajan',
    },
  },
  compliments: {
    heading: 'WITH BEST COMPLIMENTS FROM',
    names: [
      'Shri Ramchandra & Smt. Laxmi',
      'Shri Ramanlal Mahajan',
      'Shri Daulal Mahajan',
      'Shri Kailashchand & Smt. Pushpa',
      'Shri Rajendra & Smt. Brijbala',
      'Shri Shyamsundar & Smt. Sadhana',
    ],
    specialInvitationHeading: 'SPECIAL INVITATION',
    specialInvitationName: 'Shri Giriraj Ji Saraf & Smt. Vinita (Maheshwar)',
  },
  ceremonialDetails: {
    baraat: {
      title: 'BARAAT',
      lead: 'Baraat will proceed from:',
      detail: 'Kanhaiya Cutpiece wale ke yahan se Vallabha Garden.',
    },
    mamera: {
      title: 'MAMERA',
      lead: 'Mamera will arrive from:',
      detail:
        'Shri Ganpati Vallabhdas Ji, Rajendra Vallabhdas Ji and Vijay Vallabhdas Ji (Suhag Stores) ke yahan se.',
    },
  },
  rsvp: {
    whatsappNumber: '919876543210',
    whatsappDisplay: '+91 98765 43210',
    whatsappMessage:
      'Hello! I would love to attend the wedding celebration of Madhur & Khushi on 27 December 2026 in Khargone. Looking forward to being a part of your special day.',
  },
  copy: {
    invocationSanskrit: '॥ श्री गणेशाय नमः ॥',
    outerCardLead: 'A DIVINE UNION AWAITS',
    outerCardSubtext: 'We cordially invite you to grace the auspicious occasion of the marriage of',
    outerCardBlessing:
      'With the blessings of our elders and the joy of two families uniting as one.',
    welcomeLead: 'Together with their families',
    storyHeading: 'THE WEDDING CELEBRATION',
    storyParagraphs: [
      'Two hearts, one beautiful journey, and a lifetime of togetherness.',
      'With the blessings of the divine and the love of our families, we invite you to become a part of our most cherished celebration.',
      'May this beautiful union be filled with love, happiness and countless blessings.',
    ],
    presenceHeading: 'YOUR PRESENCE MEANS THE WORLD TO US.',
    presenceParagraphs: [
      'We would be delighted to have you with us as we begin this beautiful journey together.',
      'Your presence and blessings will make our celebration truly special.',
    ],
    guestNoteHeading: 'A NOTE TO OUR DEAR GUESTS',
    guestNoteBlocks: [
      {
        heading: 'COME CELEBRATE WITH US',
        body: 'Join us in celebrating the beautiful traditions, joy and togetherness of our families.',
      },
      {
        heading: 'BE PART OF EVERY MOMENT',
        body: 'We look forward to sharing laughter, love and countless beautiful memories with you.',
      },
    ],
    closingBlessing: 'WITH LOVE & BLESSINGS',
  },
  assets: {
    ganeshaEmblem: './src/assets/images/ganesha_emblem_gold_1795374881371.jpg',
    welcomePalace: './src/assets/images/divine_welcome_palace_1795374881163.jpg',
    shivaHand: './src/assets/images/shiva_hand_left_entry_3d_1795686253134.jpg',
    parvatiHand: './src/assets/images/parvati_hand_right_entry_3d_1795689496793.jpg',
    storyMandap: './src/assets/images/wedding_story_mandap_1795374882233.jpg',
    yourPresencePalace: './src/assets/images/your_presence_palace_1795374882540.jpg',
    finalPalaceNight: './src/assets/images/func_reception_palace_1795374894290.jpg',
    ganeshPujan: './src/assets/images/func_ganesh_pujan_1795374882339.jpg',
    mehendi: './src/assets/images/func_mehendi_1795374882543.jpg',
    haldiMela: './src/assets/images/func_haldi_mela_1795374880847.jpg',
    sangeetNight: './src/assets/images/func_sangeet_night_1795374882897.jpg',
    weddingChapter: './src/assets/images/func_wedding_chapter_1795374881738.jpg',
    receptionPalace: './src/assets/images/func_reception_palace_1795374894290.jpg',
    shivaParvatiKailash: './src/assets/images/shiva_parvati_kailash_1795783215611.jpg',
    kailashIvoryBackdrop: './src/assets/images/kailash_ivory_backdrop_1795783216797.jpg',
  },
  functions: [
    {
      id: 'mehendi',
      number: '01',
      name: 'MEHENDI',
      displayTitle: 'Mehendi',
      dateGroup: '25 DECEMBER 2026',
      date: '25 December 2026',
      time: '2:00 PM',
      venue: VENUE_DISPLAY,
      venueAddressLine: 'Diversion Road, Khargone, Madhya Pradesh, India.',
      city: 'Khargone',
      address: VENUE_FULL_ADDRESS,
      mapsUrl: VENUE_MAPS_URL,
      description:
        'An afternoon bathed in sunlit arches, fragrant jasmine garlands, folk melodies, and intricate henna artistry.',
      image: './src/assets/images/func_mehendi_1795374882543.jpg',
      theme: 'gold',
    },
    {
      id: 'ganesh-pujan-haldi',
      number: '02',
      name: 'SHRI GANESH PUJAN & HALDI',
      displayTitle: 'Shri Ganesh Pujan & Haldi',
      dateGroup: '26 DECEMBER 2026',
      date: '26 December 2026',
      time: '8:30 AM',
      venue: VENUE_DISPLAY,
      venueAddressLine: 'Diversion Road, Khargone, Madhya Pradesh, India.',
      city: 'Khargone',
      address: VENUE_FULL_ADDRESS,
      mapsUrl: VENUE_MAPS_URL,
      description:
        'Invoking the sacred blessings of Lord Ganesha followed by cascading marigolds, sacred turmeric rituals, and joyful morning celebrations.',
      image: './src/assets/images/func_haldi_mela_1795374880847.jpg',
      theme: 'saffron',
    },
    {
      id: 'mandap-grah-shanti',
      number: '03',
      name: 'MANDAP & GRAH SHANTI',
      displayTitle: 'Mandap & Grah Shanti',
      dateGroup: '26 DECEMBER 2026',
      date: '26 December 2026',
      time: '3:00 PM',
      venue: VENUE_DISPLAY,
      venueAddressLine: 'Diversion Road, Khargone, Madhya Pradesh, India.',
      city: 'Khargone',
      address: VENUE_FULL_ADDRESS,
      mapsUrl: VENUE_MAPS_URL,
      description:
        'Sacred Vedic ceremonies sanctifying the wedding mandap and invoking celestial harmony, peace, and ancestral blessings.',
      image: './src/assets/images/func_ganesh_pujan_1795374882339.jpg',
      theme: 'gold',
    },
    {
      id: 'sangeet',
      number: '04',
      name: 'SANGEET',
      displayTitle: 'Sangeet',
      dateGroup: '26 DECEMBER 2026',
      date: '26 December 2026',
      time: '9:30 PM',
      venue: VENUE_DISPLAY,
      venueAddressLine: 'Diversion Road, Khargone, Madhya Pradesh, India.',
      city: 'Khargone',
      address: VENUE_FULL_ADDRESS,
      mapsUrl: VENUE_MAPS_URL,
      description:
        'A starlit royal evening filled with glowing lanterns, grand melodies, joyful rhythms, and celebratory dances.',
      image: './src/assets/images/func_sangeet_night_1795374882897.jpg',
      theme: 'navy',
    },
    {
      id: 'mamera',
      number: '05',
      name: 'MAMERA',
      displayTitle: 'Mamera',
      dateGroup: '27 DECEMBER 2026',
      date: '27 December 2026',
      time: '10:00 AM',
      venue: VENUE_DISPLAY,
      venueAddressLine: 'Diversion Road, Khargone, Madhya Pradesh, India.',
      city: 'Khargone',
      address: VENUE_FULL_ADDRESS,
      mapsUrl: VENUE_MAPS_URL,
      description:
        'A cherished family tradition celebrating warmth, blessings, and heartfelt hospitality from the maternal family.',
      image: './src/assets/images/divine_welcome_palace_1795374881163.jpg',
      theme: 'gold',
    },
    {
      id: 'shubh-lagna',
      number: '06',
      name: 'SHUBH LAGNA',
      displayTitle: 'Shubh Lagna',
      dateGroup: '27 DECEMBER 2026',
      date: '27 December 2026',
      time: '6:45 PM',
      specialNote: 'GORAJ LAGNA',
      venue: VENUE_DISPLAY,
      venueAddressLine: 'Diversion Road, Khargone, Madhya Pradesh, India.',
      city: 'Khargone',
      address: VENUE_FULL_ADDRESS,
      mapsUrl: VENUE_MAPS_URL,
      description:
        'The auspicious celestial union of Madhur & Khushi beneath the sacred mandap, illuminated by brass diyas, Vedic chants, and eternal vows.',
      image: './src/assets/images/func_wedding_chapter_1795374881738.jpg',
      theme: 'maroon',
    },
    {
      id: 'ashirwad-samaroh-swaruchi-bhoj',
      number: '07',
      name: 'ASHIRWAD SAMAROH & SWARUCHI BHOJ',
      displayTitle: 'Ashirwad Samaroh & Swaruchi Bhoj',
      dateGroup: '27 DECEMBER 2026',
      date: '27 December 2026',
      time: '8:30 PM onwards',
      venue: VENUE_DISPLAY,
      venueAddressLine: 'Diversion Road, Khargone, Madhya Pradesh, India.',
      city: 'Khargone',
      address: VENUE_FULL_ADDRESS,
      mapsUrl: VENUE_MAPS_URL,
      description:
        'An illuminated evening of heartfelt blessings for Madhur & Khushi, accompanied by royal hospitality and a festive feast.',
      image: './src/assets/images/func_reception_palace_1795374894290.jpg',
      theme: 'divine',
    },
  ],
  gallery: {
    kicker: 'MOMENTS IN GOLD',
    heading: 'OUR PRE-WEDDING STORY',
    subtitle: 'A collection of moments, memories and beautiful beginnings.',
    slots: [
      {
        id: 'slot-1',
        romanNumeral: 'I',
        title: 'The First Glance',
        caption: 'Where destiny quietly whispered the beginning of forever.',
        dateLabel: 'Memory 01',
        imageUrl: './assets/aistudio/WhatsApp_Image_2026-11-27_at_7.25.24_PM__1__50a65739.jpeg',
        objectPosition: '50% 35%',
        aspect: 'portrait',
      },
      {
        id: 'slot-2',
        romanNumeral: 'II',
        title: 'Golden Hour Serenity',
        caption: 'Soft amber light and promises shared in silence.',
        dateLabel: 'Memory 02',
        imageUrl: './assets/aistudio/WhatsApp_Image_2026-11-27_at_7.25.24_PM_6617bb27.jpeg',
        objectPosition: '50% 45%',
        aspect: 'portrait',
      },
      {
        id: 'slot-3',
        romanNumeral: 'III',
        title: 'Sacred Promises',
        caption: 'Hand in hand beneath timeless palace arches.',
        dateLabel: 'Memory 03',
        imageUrl: './assets/aistudio/WhatsApp_Image_2026-11-27_at_7.22.29_PM__1__4086c280.jpeg',
        objectPosition: '58% 58%',
        aspect: 'portrait',
      },
      {
        id: 'slot-4',
        romanNumeral: 'IV',
        title: 'Laughter & Light',
        caption: 'Joyful moments etched gently in champagne gold.',
        dateLabel: 'Memory 04',
        imageUrl: './assets/aistudio/WhatsApp_Image_2026-11-27_at_7.22.28_PM_ffd1818c.jpeg',
        objectPosition: '50% 42%',
        aspect: 'portrait',
      },
      {
        id: 'slot-5',
        romanNumeral: 'V',
        title: 'Royal Heritage',
        caption: 'Timeless silhouettes amidst carved sandstone corridors.',
        dateLabel: 'Memory 05',
        imageUrl: './assets/aistudio/WhatsApp_Image_2026-11-27_at_7.22.29_PM_dc879b0e.jpeg',
        objectPosition: '76% 55%',
        aspect: 'landscape',
      },
    ],
  },
  music: {
    src: 'https://youtu.be/4DkNCgUXbig?si=GxCfgImOlN058nL5',
    title: 'Parvati Boli Shankar Se — Hansraj Raghuwanshi',
  },
};

export function getWhatsAppRsvpUrl(config: WeddingConfig = weddingConfig): string {
  const digits = config.rsvp.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(config.rsvp.whatsappMessage)}`;
}
