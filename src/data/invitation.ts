export type Language = 'en' | 'te';
export type ThemeMode = 'light' | 'dark';

export interface ScheduleStage {
  id: string;
  tag: string;
  title: string;
  time: string;
  description: string;
  highlight?: boolean;
}

export interface JourneyCard {
  number: string;
  label: string;
  title: string;
  body: string;
}

export interface InvitationLocaleContent {
  metaTitle: string;
  entrance: {
    sanskritVerse: string;
    familyBanner: string;
    heading: string;
    hostsLabel: string;
    hostsLine: string;
    dateChip: string;
    ctaLabel: string;
    hint: string;
  };
  nav: {
    crest: string;
    hero: string;
    journey: string;
    schedule: string;
    venue: string;
    blessings: string;
    replay: string;
    switchToDark: string;
    switchToLight: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hostsIntro: string;
    hostsNames: string;
    dateBadge: string;
    muhurthamBadge: string;
    lunchBadge: string;
    countdownTitle: string;
    countdownUnits: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    countdownStarted: string;
    scrollPrompt: string;
  };
  journey: {
    eyebrow: string;
    heading: string;
    lead: string;
    cards: JourneyCard[];
    photoCaption: string;
  };
  schedule: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    dateLabel: string;
    dateValue: string;
    muhurthamLabel: string;
    muhurthamValue: string;
    lunchLabel: string;
    lunchValue: string;
    calendarBtn: string;
    stages: ScheduleStage[];
    photoTitle: string;
    photoSubtitle: string;
  };
  venue: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    residenceName: string;
    cityLabel: string;
    coordsLabel: string;
    openMapsBtn: string;
    copyCoordsBtn: string;
    copiedFeedback: string;
    arrivalTitle: string;
    arrivalNotes: string[];
  };
  blessings: {
    eyebrow: string;
    heading: string;
    quote: string;
    letterBody: string;
    signOffLabel: string;
    hostSignature: string;
    blessingBtn: string;
    blessingConfirmed: string;
    blessingCountLabel: string;
  };
  footer: {
    familyBanner: string;
    hosts: string;
    dateAndPlace: string;
    closingLine: string;
    backToTop: string;
    replayEntrance: string;
  };
}

export const EVENT_CONFIG = {
  isoDateTime: '2026-12-04T10:12:00+05:30',
  endIsoDateTime: '2026-12-04T16:00:00+05:30',
  coordinates: '17.816892, 83.251194',
  mapsUrl: 'https://maps.google.com/?q=17.816892,83.251194&entry=gps&g_st=aw',
};

export const invitationContent: Record<Language, InvitationLocaleContent> = {
  en: {
    metaTitle: "Sabhapathi Family's House Warming Invitation | Sabhapathi Kalavathi",
    entrance: {
      sanskritVerse: '॥ Sri Ganeshaya Namah • Shubham Bhavatu ॥',
      familyBanner: 'Sabhapathi Family Cordially Invites You',
      heading: "Sabhapathi Family's\nHouse Warming Invitation",
      hostsLabel: 'Warmly Hosted By',
      hostsLine: 'Sabhapathi Kalavathi',
      dateChip: 'Fri, 4 Dec 2026 • Muhurtham 10:12 AM • Lunch 1:00 PM',
      ctaLabel: 'Light the Lamp & Enter',
      hint: 'Tap the sacred flame or press Enter to unveil the invitation',
    },
    nav: {
      crest: 'Sabhapathi',
      hero: 'Home',
      journey: 'Milestone',
      schedule: 'Schedule',
      venue: 'Location',
      blessings: 'Blessings',
      replay: 'Replay Entrance',
      switchToDark: 'Switch to Dark Mode',
      switchToLight: 'Switch to Light Mode',
    },
    hero: {
      eyebrow: 'Auspicious House Warming Ceremony',
      title: "Sabhapathi Family's\nHouse Warming Invitation",
      subtitle:
        'With gratitude in our hearts and joy in every corner, we welcome you to step across our new threshold and bless our new home.',
      hostsIntro: 'Warmly Invited By',
      hostsNames: 'Sabhapathi Kalavathi',
      dateBadge: 'Friday, 4 December 2026',
      muhurthamBadge: 'Muhurtham • 10:12 AM',
      lunchBadge: 'Festive Lunch • 1:00 PM',
      countdownTitle: 'Counting Down to the Celebration',
      countdownUnits: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Mins',
        seconds: 'Secs',
      },
      countdownStarted: 'Today We Celebrate Together',
      scrollPrompt: 'Explore the Invitation',
    },
    journey: {
      eyebrow: 'A Cherished Beginning',
      heading: 'Built on Love, Prayers & Family Grace',
      lead: 'A home becomes truly alive only when filled with the footsteps, laughter, and heartfelt blessings of the people we hold dear.',
      cards: [
        {
          number: '01',
          label: 'The Dream',
          title: 'A Sanctuary of Peace',
          body: 'Crafted with patience and devotion, every room of this new residence carries hopes for serenity, warmth, and lifelong memories.',
        },
        {
          number: '02',
          label: 'The Tradition',
          title: 'Vedic Rituals & Kalasham',
          body: 'We begin with sacred prayers, glowing brass diyas, and mango-leaf toranams to invite abundance and auspicious energy.',
        },
        {
          number: '03',
          label: 'The Gathering',
          title: 'Shared Joy at the Table',
          body: 'Your presence at our family lunch makes this milestone complete. Join us in celebrating this proud moment for Sabhapathi Kalavathi & family.',
        },
      ],
      photoCaption: 'Warmth, serenity & sunlit corners awaiting your arrival',
    },
    schedule: {
      eyebrow: 'Ceremony Itinerary',
      heading: 'Friday, 4 December 2026',
      subtitle: 'Sacred morning rituals followed by an auspicious family feast.',
      dateLabel: 'Ceremony Date',
      dateValue: 'Fri, 4 Dec 2026',
      muhurthamLabel: 'Muhurtham',
      muhurthamValue: '10:12 AM',
      lunchLabel: 'Lunch Time',
      lunchValue: '1:00 PM Onwards',
      calendarBtn: 'Add to Calendar (.ics)',
      stages: [
        {
          id: 'pooja',
          tag: 'Auspicious Muhurtham',
          title: 'Gruha Pravesham & Sacred Pooja',
          time: '10:12 AM',
          description:
            'Traditional entry at the auspicious 10:12 AM Muhurtham with the sacred Kalasham, Vastu prayers, and Ganapathi Homam to sanctify every corner of the home.',
        },
        {
          id: 'welcome',
          tag: 'Family Reception',
          title: 'Welcoming Loved Ones & Tour',
          time: 'Late Morning',
          description:
            'Receiving elders, relatives, and friends with kumkum, flowers, and warm conversations across our new living space.',
        },
        {
          id: 'lunch',
          tag: 'Main Feast',
          title: 'Festive Gruha Pravesham Lunch',
          time: '1:00 PM',
          description:
            'A celebratory traditional meal served with warmth and gratitude. We warmly request your presence with family.',
          highlight: true,
        },
      ],
      photoTitle: 'Auspicious Beginnings',
      photoSubtitle: 'Kalasham, jasmine garlands & brass lamps lit for prosperity',
    },
    venue: {
      eyebrow: 'Directions & Venue',
      heading: 'Grace Our New Residence',
      subtitle: 'Follow the exact GPS pin below for effortless navigation straight to our doorstep.',
      residenceName: 'Sabhapathi Residence',
      cityLabel: 'Visakhapatnam, Andhra Pradesh',
      coordsLabel: 'GPS: 17.816892° N, 83.251194° E',
      openMapsBtn: 'Open in Google Maps',
      copyCoordsBtn: 'Copy GPS Pin',
      copiedFeedback: 'Location link copied!',
      arrivalTitle: 'Arrival Guide',
      arrivalNotes: [
        'Tap "Open in Google Maps" for turn-by-turn live directions to the pinned entrance.',
        'Muhurtham is at 10:12 AM, followed by festive lunch from 1:00 PM on Friday, 4 December 2026.',
        'Your blessings and presence with family are the greatest gifts we could ask for.',
      ],
    },
    blessings: {
      eyebrow: 'Heartfelt Invitation',
      heading: 'Your Presence Is Our Blessing',
      quote: '“May this threshold forever welcome peace, kindness, and cherished company.”',
      letterBody:
        'As we step into our new home, we warmly invite you and your family to share in our happiness. Come bless our new beginning with your warm wishes, laughter, and company over lunch.',
      signOffLabel: 'With affection & regards,',
      hostSignature: 'Sabhapathi Kalavathi',
      blessingBtn: 'Shower Your Blessings',
      blessingConfirmed: 'Thank you for your warm blessings! We look forward to welcoming you.',
      blessingCountLabel: 'blessings showered',
    },
    footer: {
      familyBanner: "Sabhapathi Family's House Warming Invitation",
      hosts: 'Sabhapathi Kalavathi',
      dateAndPlace: 'Friday, 4 December 2026 • Muhurtham 10:12 AM • Lunch 1:00 PM • Visakhapatnam',
      closingLine: 'Crafted with warmth for our family & dear friends',
      backToTop: 'Back to Top',
      replayEntrance: 'Replay Entrance',
    },
  },
  te: {
    metaTitle: 'సభాపతి వారి గృహప్రవేశ ఆహ్వానం | సభాపతి కళావతి',
    entrance: {
      sanskritVerse: '॥ శ్రీ గణేశాయ నమః • శుభం భవతు ॥',
      familyBanner: 'సభాపతి కుటుంబ సభ్యుల సాదర ఆహ్వానం',
      heading: 'సభాపతి వారి\nగృహప్రవేశ ఆహ్వానం',
      hostsLabel: 'ఆహ్వానించువారు',
      hostsLine: 'సభాపతి కళావతి',
      dateChip: 'శుక్ర, 4 డిసెం 2026 • ముహూర్తం ఉ. 10:12 • విందు మ. 1:00 గం॥',
      ctaLabel: 'దీపం వెలిగించి లోపలికి రండి',
      hint: 'ఆహ్వాన పత్రికను తెరవడానికి పవిత్ర జ్యోతిని తాకండి',
    },
    nav: {
      crest: 'సభాపతి',
      hero: 'ఆహ్వానం',
      journey: 'విశేషాలు',
      schedule: 'కార్యక్రమం',
      venue: 'వేదిక',
      blessings: 'ఆశీస్సులు',
      replay: 'మళ్ళీ చూడండి',
      switchToDark: 'డార్క్ మోడ్',
      switchToLight: 'లైట్ మోడ్',
    },
    hero: {
      eyebrow: 'శుభ గృహప్రవేశ మహోత్సవం',
      title: 'సభాపతి వారి\nగృహప్రవేశ ఆహ్వానం',
      subtitle:
        'భగవంతుని దయతో, పెద్దల ఆశీస్సులతో మేము నిర్మించుకున్న నూతన గృహప్రవేశ శుభ వేడుకకు మిమ్మల్ని మరియు మీ కుటుంబాన్ని ప్రేమపూర్వకంగా ఆహ్వానిస్తున్నాము.',
      hostsIntro: 'ప్రేమతో ఆహ్వానించువారు',
      hostsNames: 'సభాపతి కళావతి',
      dateBadge: 'శుక్రవారం, 4 డిసెంబర్ 2026',
      muhurthamBadge: 'శుభ ముహూర్తం • ఉ. 10:12 గం॥',
      lunchBadge: 'మధ్యాహ్న విందు • 1:00 గంటకు',
      countdownTitle: 'శుభ వేడుకకు సమయం',
      countdownUnits: {
        days: 'రోజులు',
        hours: 'గంటలు',
        minutes: 'నిమిషాలు',
        seconds: 'సెకన్లు',
      },
      countdownStarted: 'శుభ గృహప్రవేశ వేడుక ప్రారంభమైంది',
      scrollPrompt: 'వివరాలు చూడండి',
    },
    journey: {
      eyebrow: 'మా నూతన అధ్యాయం',
      heading: 'ప్రేమ, ఆశీర్వాదాలతో నిండిన కలల నిలయం',
      lead: 'బంధుమిత్రుల రాక, ఆప్యాయత మరియు పెద్దల దీవెనలతోనే ఏ ఇల్లైనా దేవాలయంగా మారుతుంది.',
      cards: [
        {
          number: '01',
          label: 'మా కల',
          title: 'శాంతి మరియు సంతోష నిలయం',
          body: 'ఎన్నో ఆశలతో, ప్రేమతో తీర్చిదిద్దుకున్న మా కొత్త ఇల్లు కుటుంబ ఆనందానికి, మధుర స్మృతులకు వేదికగా నిలవాలని కోరుకుంటున్నాము.',
        },
        {
          number: '02',
          label: 'సంప్రదాయం',
          title: 'వేద మంత్రాలు & కలశ స్థాపన',
          body: 'మామిడి తోరణాలు, దీపారాధన మరియు వేద పండితుల మంత్రోచ్ఛారణల మధ్య పవిత్ర గృహప్రవేశ పూజలు నిర్వహించబడతాయి.',
        },
        {
          number: '03',
          label: 'ఆత్మీయ కలయిక',
          title: 'కుటుంబ సభ్యులతో విందు',
          body: 'సభాపతి కళావతి గారి కుటుంబం నిర్వహించే ఈ శుభ కార్యంలో మీ రాక మాకు కొండంత ఆనందాన్ని ఇస్తుంది.',
        },
      ],
      photoCaption: 'మీ రాకకై ఎదురుచూస్తున్న ఆహ్లాదకరమైన మా నూతన గృహం',
    },
    schedule: {
      eyebrow: 'కార్యక్రమ వివరాలు',
      heading: 'శుక్రవారం, 4 డిసెంబర్ 2026',
      subtitle: 'ఉదయం పవిత్ర పూజా కార్యక్రమాలు మరియు మధ్యాహ్నం ఆత్మీయ విందు భోజనం.',
      dateLabel: 'శుభ దినం',
      dateValue: 'శుక్ర, 4 డిసెం 2026',
      muhurthamLabel: 'శుభ ముహూర్తం',
      muhurthamValue: 'ఉదయం 10:12 గం॥',
      lunchLabel: 'భోజన సమయం',
      lunchValue: 'మధ్యాహ్నం 1:00 గం॥ నుండి',
      calendarBtn: 'క్యాలెండర్‌లో చేర్చండి (.ics)',
      stages: [
        {
          id: 'pooja',
          tag: 'శుభ ముహూర్తం',
          title: 'గృహప్రవేశం & గణపతి హోమం',
          time: 'ఉదయం 10:12 గంటలకు',
          description:
            'ఉదయం 10:12 గంటల శుభ ముహూర్తాన పవిత్ర కలశంతో గృహప్రవేశం, వాస్తు పూజ మరియు గణపతి హోమాలతో నూతన గృహాన్ని ఆశీర్వదించే కార్యక్రమం.',
        },
        {
          id: 'welcome',
          tag: 'ఆత్మీయ స్వాగతం',
          title: 'బంధుమిత్రులకు ఆహ్వానం',
          time: 'మధ్యాహ్నానికి ముందు',
          description:
            'విచ్చేసిన పెద్దలు, బంధువులు మరియు స్నేహితులకు తాంబూలం, పుష్పాలతో సాదర స్వాగతం.',
        },
        {
          id: 'lunch',
          tag: 'విందు భోజనం',
          title: 'శుభ గృహప్రవేశ విందు',
          time: 'మధ్యాహ్నం 1:00 గంటకు',
          description:
            'కుటుంబ సమేతంగా విచ్చేసి ఆత్మీయ విందు ఆరగించి మాకు శుభాశీస్సులు అందించగలరని ప్రార్థన.',
          highlight: true,
        },
      ],
      photoTitle: 'శుభారంభం',
      photoSubtitle: 'మంగళ కలశం, మల్లెపూలు మరియు వెలుగుతున్న దీపాల శోభ',
    },
    venue: {
      eyebrow: 'వేదిక & మార్గదర్శి',
      heading: 'మా కొత్త ఇంటికి విచ్చేయండి',
      subtitle: 'నేరుగా మా ఇంటి వద్దకు చేరుకోవడానికి క్రింది గూగుల్ మ్యాప్స్ లింక్‌ను ఉపయోగించండి.',
      residenceName: 'సభాపతి నివాసం',
      cityLabel: 'విశాఖపట్నం, ఆంధ్రప్రదేశ్',
      coordsLabel: 'జిపిఎస్: 17.816892° N, 83.251194° E',
      openMapsBtn: 'గూగుల్ మ్యాప్స్‌లో చూడండి',
      copyCoordsBtn: 'లొకేషన్ కాపీ చేయండి',
      copiedFeedback: 'లొకేషన్ లింక్ కాపీ చేయబడింది!',
      arrivalTitle: 'రాక సూచనలు',
      arrivalNotes: [
        '"గూగుల్ మ్యాప్స్‌లో చూడండి" బటన్ నొక్కితే నేరుగా మా ఇంటి మార్గం కనిపిస్తుంది.',
        'ఉదయం 10:12 గంటలకు శుభ ముహూర్తం మరియు మధ్యాహ్నం 1:00 గంట నుండి విందు భోజనం ఏర్పాటు చేయబడింది.',
        'మీ కుటుంబ సమేత రాక మరియు ఆశీస్సులే మాకు అమూల్యమైన బహుమతి.',
      ],
    },
    blessings: {
      eyebrow: 'ఆత్మీయ ఆహ్వానం',
      heading: 'మీ ఆశీస్సులే మాకు శ్రీరామరక్ష',
      quote: '“ఈ కొత్త గడప ఎల్లప్పుడూ శాంతి, సౌభాగ్యం మరియు ఆత్మీయుల చిరునవ్వులతో కళకళలాడాలి.”',
      letterBody:
        'మా నూతన గృహప్రవేశ వేడుకకు మీరందరూ సకుటుంబంగా విచ్చేసి, విందు భోజనంలో పాల్గొని మమ్మల్ని ఆశీర్వదించాలని మనస్ఫూర్తిగా కోరుకుంటున్నాము.',
      signOffLabel: 'భవదీయులు / ప్రేమతో,',
      hostSignature: 'సభాపతి కళావతి',
      blessingBtn: 'మీ శుభాశీస్సులు పంపండి',
      blessingConfirmed: 'మీ ఆశీస్సులకు హృదయపూర్వక ధన్యవాదాలు! మిమ్మల్ని ఆహ్వానించడానికి ఎదురుచూస్తున్నాము.',
      blessingCountLabel: 'ఆశీర్వాదాలు అందాయి',
    },
    footer: {
      familyBanner: 'సభాపతి వారి గృహప్రవేశ ఆహ్వానం',
      hosts: 'సభాపతి కళావతి',
      dateAndPlace: 'శుక్రవారం, 4 డిసెంబర్ 2026 • ముహూర్తం ఉ. 10:12 గం॥ • విందు మ. 1:00 గం॥ • విశాఖపట్నం',
      closingLine: 'బంధుమిత్రులందరికీ ఆత్మీయ ఆహ్వానం',
      backToTop: 'పైకి వెళ్ళండి',
      replayEntrance: 'ప్రారంభం మళ్ళీ చూడండి',
    },
  },
};
