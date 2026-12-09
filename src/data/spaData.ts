export interface NavLinkItem {
  label: string;
  href: string;
  targetId: string;
}

export interface StatCounterItem {
  value: string;
  digits: number[];
  suffix: string;
  label: string;
  activeDots: number;
}

export interface ProcessStepItem {
  id: number;
  cardTitle: string;
  stepTitle: string;
  image: string;
  iconSvg: string;
  iconWidth: number;
  iconHeight: number;
  offsetDirection: 'left' | 'right';
}

export interface TestimonialItem {
  name: string;
  quote: string;
  avatar: string;
  layout: 'quote-top' | 'author-top';
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  specialist: string;
  coverageNote: string;
  duration: string;
  image: string;
  features: string[];
  priceLabel: string;
  priceWhole: string;
  priceDecimal: string;
  selectValue: string;
}

export interface TherapistItem {
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  image: string | null;
  linkedinUrl: string | null;
  instagramUrl: string | null;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const SITE_META = {
  brand: 'Awell Wellness Hospital',
  shortBrand: 'Awell',
  phone: '+91 75107 33000',
  phones: ['+91 75107 33000', '+91 97447 33000', '0495 223 3001'],
  email: 'contact@awell.com',
  address:
    'Murampathy Junction, Kodanchery / Thiruvambady area, Kozhikode (Calicut), Kerala – 673580',
  hours: 'Open Daily (All Days): 6:00 AM – 6:00 PM',
  triageNote: 'Open All Days 6:00 AM – 6:00 PM • Clinical & Wellness Care',
  copyright: '© 2026 Awell Wellness Hospital. All Rights Reserved.',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about', targetId: 'about' },
  { label: 'Departments', href: '#departments', targetId: 'departments' },
  { label: 'Wellness', href: '#services', targetId: 'services' },
  { label: 'Specialists', href: '#team', targetId: 'team' },
  { label: 'Contact', href: '#cta', targetId: 'cta' },
];

export const HERO_DATA = {
  eyebrow: 'Clinical & Holistic',
  headlineLine1: 'Feel Better.',
  headlineLine2: 'Live Better.',
  subtitleLine1:
    'Evidence-based hospital medicine paired with integrative wellness therapies',
  subtitleLine2:
    'designed to treat root causes, accelerate recovery, and restore lasting vitality.',
  primaryCta: 'Explore Care',
  secondaryCta: 'Learn More',
  backgroundImage: '/images/hero-bg-4.png',
  avatars: ['/images/hero-avatar-1.jpg', '/images/hero-avatar-2.jpg'],
  clientCountDigits: [2, 0, 0, 0],
  clientCountLabel: 'Patients Cared For & Restored',
};

export const WHY_CHOOSE_US_DATA = {
  eyebrow: 'Why Choose Us',
  heading:
    'Experience evidence-based hospital care designed to heal your body, calm your mind, and support lifelong recovery.',
  pills: [
    { src: '/images/about-pill-1.png', alt: 'Calm private inpatient consultation lounge' },
    { src: '/images/about-pill-2.jpg', alt: 'Therapeutic warmth and physical restoration' },
    { src: '/images/about-pill-3.jpg', alt: 'Quiet respiratory and relaxation recovery suite' },
  ],
  stats: [
    {
      value: '25K+',
      digits: [2, 5],
      suffix: 'K+',
      label: 'Patients Treated Safely',
      activeDots: 1,
    },
    {
      value: '40+',
      digits: [4, 0],
      suffix: '+',
      label: 'Physicians & Specialists',
      activeDots: 2,
    },
    {
      value: '15+',
      digits: [1, 5],
      suffix: '+',
      label: 'Years of Clinical Excellence',
      activeDots: 3,
    },
  ] as StatCounterItem[],
};

export const PROCESS_DATA = {
  eyebrow: 'Patient Journey',
  headingLine1: 'More Than a Treatment,',
  headingLine2: 'Complete Healing Care.',
  subtitle:
    'Every visit unites medical diagnostics with restorative wellness through calm, intentional, physician-led care.',
  ctaLabel: 'View Departments',
  steps: [
    {
      id: 1,
      cardTitle: '1. Diagnostic & health evaluation',
      stepTitle: 'Diagnostic evaluation',
      image: '/images/about-pill-1.png',
      iconSvg: '/icons/process-step-1.svg',
      iconWidth: 180,
      iconHeight: 97,
      offsetDirection: 'left',
    },
    {
      id: 2,
      cardTitle: '2. Integrated physician & care plan',
      stepTitle: 'Integrated care plan',
      image: '/images/about-pill-3.jpg',
      iconSvg: '/icons/process-step-2.svg',
      iconWidth: 180,
      iconHeight: 160,
      offsetDirection: 'right',
    },
    {
      id: 3,
      cardTitle: '3. Calm recovery & guided follow-up',
      stepTitle: 'Guided hospital recovery',
      image: '/images/dept-suite.jpg',
      iconSvg: '/icons/process-step-3.svg',
      iconWidth: 180,
      iconHeight: 120,
      offsetDirection: 'left',
    },
  ] as ProcessStepItem[],
};

export const TESTIMONIALS_DATA = {
  headingLine1: 'What Our Patients Say',
  headingLine2: 'About Awell',
  subtitle:
    'Seamless clinical coordination and restorative comfort — from first consultation through lasting recovery.',
  items: [
    {
      name: 'Fahad Sha',
      quote:
        '“I visited this hospital for my skin issues and got excellent results within weeks. The doctor is very approachable, with the best staff and a great atmosphere.”',
      avatar: 'FS',
      layout: 'quote-top',
    },
    {
      name: 'Rafeeq Kaithapoyil',
      quote:
        '“Very nice experience. Good doctors and well-trained staff. The therapy was awesome.”',
      avatar: 'RK',
      layout: 'author-top',
    },
    {
      name: 'Rukhiya Jk',
      quote:
        '“The wound on the underside of my foot healed within 2–3 weeks. Thank you for the excellent hospitality and attentive care.”',
      avatar: 'RJ',
      layout: 'quote-top',
    },
    {
      name: 'Muhammad Aslam',
      quote:
        '“I experienced an amazing full-body massage. The service was very nice and the staff is very cooperative.”',
      avatar: 'MA',
      layout: 'author-top',
    },
    {
      name: 'Uneesh N Nair',
      quote:
        '“Good treatment, a very clean and well-maintained area, and marvelous dealing from the entire team.”',
      avatar: 'UN',
      layout: 'quote-top',
    },
    {
      name: 'Rafeeh Ahsani',
      quote:
        '“Best and caring treatment with incredible results — truly a wonderful healing experience.”',
      avatar: 'RA',
      layout: 'author-top',
    },
  ] as TestimonialItem[],
};

export const DEPARTMENTS_DATA = {
  eyebrow: 'Medical Wing',
  heading: 'Our Medical Departments',
  subtitle:
    'Seven specialized hospital departments staffed by board-certified physicians, diagnostics specialists, and clinical nursing teams.',
  highlightTitle: 'Direct Outpatient & Specialist Care',
  highlightBody:
    'Self-referrals and physician referrals accepted across all seven clinical departments, with direct referrals into our integrative wellness programs when needed.',
  items: [
    {
      id: 'ortho-neuro',
      title: 'Orthopedics & Neurology',
      category: 'Department 01 • Ortho Neuro',
      summary:
        'Integrated diagnosis and treatment for musculoskeletal injuries, spine disorders, nerve compression, chronic migraines, and post-surgical neuromuscular restoration.',
      specialist: 'Dr. Hallaj Abdurahiman, BUMS & Neurology Specialists',
      coverageNote: 'Accepted by major PPO/HMO plans & accident/surgical coverage.',
      duration: '45 Min Specialist Consult',
      image: '/images/dept-rehab.jpg',
      features: [
        'Joint, spine & sports injury diagnostics',
        'Neurological & nerve conduction assessment',
        'Non-surgical pain & mobility protocols',
        'Coordinated post-op rehabilitation handoff',
      ],
      priceLabel: 'Consultation:',
      priceWhole: '145',
      priceDecimal: '.00',
      selectValue: 'Dept 1. Orthopedics & Neurology',
    },
    {
      id: 'gastroenterology',
      title: 'Gastroenterology',
      category: 'Department 02 • Digestive Care',
      summary:
        'Comprehensive evaluation and minimally invasive management of digestive health, liver function, reflux, IBD, and microbiome-linked metabolic conditions.',
      specialist: 'Dr. Arshad, BUMS — Gastroenterology Specialist',
      coverageNote: 'Covered by standard medical insurance & preventive screening benefits.',
      duration: '45 Min Consult & Workup',
      image: '/images/dept-diagnostics.jpg',
      features: [
        'Endoscopic & diagnostic GI evaluation',
        'Reflux, IBS & inflammatory bowel care',
        'Hepatology & pancreatic health monitoring',
        'Medical nutrition therapy integration',
      ],
      priceLabel: 'Consultation:',
      priceWhole: '150',
      priceDecimal: '.00',
      selectValue: 'Dept 2. Gastroenterology',
    },
    {
      id: 'dermatology',
      title: 'Dermatology',
      category: 'Department 03 • Skin Health',
      summary:
        'Medical dermatology covering acute and chronic skin conditions, mole mapping, dermatopathology, allergy patch testing, and clinical skin barrier restoration.',
      specialist: 'Dr. Hallaj Abdurahiman, BUMS — Dermatology & Varicose Vein Specialist',
      coverageNote: 'Diagnostic exams & medical dermatology covered by insurance.',
      duration: '30–45 Min Exam',
      image: '/images/service-spa.png',
      features: [
        'Full-body skin cancer & mole screening',
        'Eczema, psoriasis & acne medical treatment',
        'Biopsy, laser & dermatologic procedures',
        'Post-procedure clinical barrier recovery',
      ],
      priceLabel: 'Consultation:',
      priceWhole: '130',
      priceDecimal: '.00',
      selectValue: 'Dept 3. Dermatology',
    },
    {
      id: 'gynecology',
      title: 'Gynecology',
      category: 'Department 04 • Women’s Health',
      summary:
        'Compassionate reproductive, hormonal, and preventive gynecological care across every stage of life, supported by serene restorative recovery suites.',
      specialist: 'Dr. Hamna Sherin, BUMS — Gynecology Specialist',
      coverageNote: 'Preventive well-woman exams & specialist consults accepted.',
      duration: '45 Min Private Consult',
      image: '/images/faq-hospital.jpg',
      features: [
        'Annual preventive screenings & ultrasound',
        'PCOS, endocrine & menopause management',
        'Maternal & postnatal recovery coordination',
        'Minimally invasive gynecological procedures',
      ],
      priceLabel: 'Consultation:',
      priceWhole: '140',
      priceDecimal: '.00',
      selectValue: 'Dept 4. Gynecology',
    },
    {
      id: 'pediatrics',
      title: 'Pediatrics',
      category: 'Department 05 • Child & Adolescent Care',
      summary:
        'Family-centered primary and specialty care for infants, children, and adolescents, designed in calm, anxiety-reducing clinical suites.',
      specialist: 'Board-Certified Pediatricians & Nurse Practitioners',
      coverageNote: 'Full insurance billing including immunizations & wellness checks.',
      duration: '30–45 Min Family Visit',
      image: '/images/about-pill-1.png',
      features: [
        'Newborn, child & adolescent wellness exams',
        'Routine immunizations & growth milestones',
        'Acute pediatric illness & allergy evaluation',
        'Family nutrition & sleep guidance',
      ],
      priceLabel: 'Consultation:',
      priceWhole: '115',
      priceDecimal: '.00',
      selectValue: 'Dept 5. Pediatrics',
    },
    {
      id: 'pulmonology',
      title: 'Pulmonology',
      category: 'Department 06 • Respiratory Care',
      summary:
        'Specialized respiratory diagnostics and therapy for asthma, COPD, sleep-related breathing disorders, and post-infectious lung rehabilitation.',
      specialist: 'Board-Certified Pulmonologists & Respiratory Therapists',
      coverageNote: 'Pulmonary function testing & consults covered under medical plans.',
      duration: '45–60 Min Lung Workup',
      image: '/images/about-pill-3.jpg',
      features: [
        'Spirometry & pulmonary function testing',
        'Asthma, chronic cough & airway management',
        'Sleep apnea & respiratory sleep testing',
        'Pulmonary rehabilitation & breathing therapy',
      ],
      priceLabel: 'Consultation:',
      priceWhole: '150',
      priceDecimal: '.00',
      selectValue: 'Dept 6. Pulmonology',
    },
    {
      id: 'rheumatology',
      title: 'Rheumatology',
      category: 'Department 07 • Autoimmune & Joint Care',
      summary:
        'Targeted diagnostic workups and long-term remission strategies for autoimmune conditions, inflammatory arthritis, lupus, gout, and systemic connective tissue disorders.',
      specialist: 'Dr. Junaid, BUMS & Rheumatology Panel',
      coverageNote: 'Major insurance plans accepted; pre-authorization support included.',
      duration: '60 Min Comprehensive Consult',
      image: '/images/dept-suite.jpg',
      features: [
        'Autoimmune & inflammatory biomarker panels',
        'Arthritis, lupus & joint preservation care',
        'Targeted biologic & infusion coordination',
        'Anti-inflammatory nutrition & hydro-rehab pairing',
      ],
      priceLabel: 'Consultation:',
      priceWhole: '155',
      priceDecimal: '.00',
      selectValue: 'Dept 7. Rheumatology',
    },
  ] as ServiceItem[],
};

export const SERVICES_DATA = {
  eyebrow: 'Integrative Wing',
  heading: 'Wellness Programs',
  subtitle:
    'Six traditional and clinical wellness therapies — Massage, Dhara, Kizhi, Steam Bath, Cupping, and Face Pack — designed to restore balance and accelerate healing.',
  items: [
    {
      id: 'wellness-massage',
      title: 'Massage',
      category: 'Wellness Program • Therapeutic Bodywork',
      summary:
        'Targeted full-body and localized therapeutic massage using warm herbal oils to relieve muscular stiffness, improve circulation, and calm nervous tension.',
      specialist: 'Dr. Hallaj Abdurahiman, BUMS & Bodywork Team',
      coverageNote: 'Available standalone or paired with Orthopedic rehabilitation.',
      duration: '60 Min Therapy Session',
      image: '/images/service-spa.png',
      features: [
        'Deep tissue & relaxation massage',
        'Warm medicated herbal oils',
        'Tension & circulation relief',
      ],
      priceLabel: 'Program:',
      priceWhole: '85',
      priceDecimal: '.00',
      selectValue: 'Wellness 1. Massage',
    },
    {
      id: 'wellness-dhara',
      title: 'Dhara',
      category: 'Wellness Program • Neuro-Calming Therapy',
      summary:
        'A gentle, continuous stream of warm medicated oil poured rhythmically over the forehead to deeply soothe the nervous system, improve sleep quality, and ease headaches.',
      specialist: 'Dr. Junaid, BUMS & Traditional Care Team',
      coverageNote: 'Integrative therapy supporting stress & sleep care.',
      duration: '45–60 Min Session',
      image: '/images/wellness-dhara.jpg',
      features: [
        'Continuous warm herbal oil stream',
        'Deep nervous system relaxation',
        'Sleep & migraine support',
        'Calm post-therapy rest',
      ],
      priceLabel: 'Program:',
      priceWhole: '110',
      priceDecimal: '.00',
      selectValue: 'Wellness 2. Dhara',
    },
    {
      id: 'wellness-kizhi',
      title: 'Kizhi',
      category: 'Wellness Program • Herbal Poultice Therapy',
      summary:
        'Warm linen boluses filled with therapeutic herbs and medicated oils rhythmically pressed along joints and muscles to ease stiffness, arthritis pain, and inflammation.',
      specialist: 'Dr. Hallaj Abdurahiman, BUMS & Rehab Team',
      coverageNote: 'Recommended complement to Orthopedics & Rheumatology care.',
      duration: '50 Min Clinical Session',
      image: '/images/wellness-kizhi.jpg',
      features: [
        'Warm herbal bolus compressions',
        'Joint stiffness & pain relief',
        'Targeted musculoskeletal care',
        'Deep tissue warmth & mobility',
      ],
      priceLabel: 'Program:',
      priceWhole: '105',
      priceDecimal: '.00',
      selectValue: 'Wellness 3. Kizhi',
    },
    {
      id: 'wellness-steam-bath',
      title: 'Steam Bath',
      category: 'Wellness Program • Herbal Thermal Chamber',
      summary:
        'Medicated herbal steam therapy inside a tranquil temperature-controlled chamber to open pores, ease respiratory congestion, and support deep detoxification.',
      specialist: 'Awell Hydro-Thermal Wellness Team',
      coverageNote: 'Ideal follow-up after Massage or Kizhi sessions.',
      duration: '30 Min Thermal Session',
      image: '/images/wellness-steam.jpg',
      features: [
        'Medicated herbal steam mist',
        'Respiratory & sinus relief',
        'Deep thermal detoxification',
        'Post-steam herbal hydration',
      ],
      priceLabel: 'Program:',
      priceWhole: '75',
      priceDecimal: '.00',
      selectValue: 'Wellness 4. Steam Bath',
    },
    {
      id: 'wellness-cupping',
      title: 'Cupping',
      category: 'Wellness Program • Hijama & Myofascial Care',
      summary:
        'Physician-supervised clinical cupping therapy to decompress tight fascia, clear stagnant tension, boost localized micro-circulation, and accelerate tissue recovery.',
      specialist: 'Dr. Hallaj Abdurahiman, BUMS & Dr. Junaid, BUMS',
      coverageNote: 'Performed under strict sterile hospital clinical standards.',
      duration: '45 Min Clinical Session',
      image: '/images/wellness-cupping.jpg',
      features: [
        'Sterile clinical cupping protocol',
        'Myofascial tension release',
        'Micro-circulation recovery boost',
        'Physician-guided assessment',
      ],
      priceLabel: 'Program:',
      priceWhole: '95',
      priceDecimal: '.00',
      selectValue: 'Wellness 5. Cupping',
    },
    {
      id: 'wellness-face-pack',
      title: 'Face Pack',
      category: 'Wellness Program • Botanical Skin Care',
      summary:
        'Customized herbal and mineral clay face pack therapy crafted under dermatological supervision to calm inflammation, deeply hydrate, and restore natural skin radiance.',
      specialist: 'Dr. Hallaj Abdurahiman, BUMS & Clinical Estheticians',
      coverageNote: 'Formulated for sensitive and recovering skin types.',
      duration: '45 Min Facial Session',
      image: '/images/wellness-facepack.jpg',
      features: [
        'Botanical clay & herbal infusion',
        'Soothing skin barrier hydration',
        'Gentle lymphatic facial massage',
        'Dermatologist-guided care',
      ],
      priceLabel: 'Program:',
      priceWhole: '90',
      priceDecimal: '.00',
      selectValue: 'Wellness 6. Face Pack',
    },
  ] as ServiceItem[],
};

export const TEAM_DATA = {
  eyebrow: 'Our Specialists',
  heading: 'Meet Our Clinical Team',
  members: [
    {
      name: 'Dr. Hallaj Abdurahiman',
      role: 'BUMS • Dermatology, Varicose Vein & Ortho Specialist',
      bio: 'Dr. Hallaj Abdurahiman specializes in clinical dermatology, targeted varicose vein care, and orthopedic joint management, combining Unani medical wisdom with structured hospital rehabilitation.',
      credentials: [
        'BUMS (Bachelor of Unani Medicine & Surgery)',
        'Dermatology & Varicose Vein Specialist',
        'Orthopedic & Joint Care Specialist',
      ],
      image: null,
      linkedinUrl: null,
      instagramUrl: null,
    },
    {
      name: 'Dr. Junaid',
      role: 'BUMS • Lifestyle Disease Specialist',
      bio: 'Dr. Junaid leads chronic and metabolic wellness protocols, focusing on diabetes, hypertension, thyroid balance, and root-cause preventive recovery through integrative medicine.',
      credentials: [
        'BUMS (Bachelor of Unani Medicine & Surgery)',
        'Lifestyle Disease Specialist',
        'Preventive & Metabolic Care Clinician',
      ],
      image: null,
      linkedinUrl: null,
      instagramUrl: null,
    },
    {
      name: 'Dr. Arshad',
      role: 'BUMS • Gastroenterology Specialist',
      bio: 'Dr. Arshad focuses on digestive health, hepatology, reflux, and gut-microbiome restoration, uniting precise clinical diagnostics with restorative dietary therapy.',
      credentials: [
        'BUMS (Bachelor of Unani Medicine & Surgery)',
        'Gastroenterology Specialist',
        'Digestive & Hepatobiliary Care',
      ],
      image: null,
      linkedinUrl: null,
      instagramUrl: null,
    },
    {
      name: 'Dr. Hamna Sherin',
      role: 'BUMS • Gynecology Specialist',
      bio: 'Dr. Hamna Sherin provides compassionate women’s health, hormonal balance, PCOS care, and restorative maternal recovery in calm, private clinical suites.',
      credentials: [
        'BUMS (Bachelor of Unani Medicine & Surgery)',
        'Gynecology Specialist',
        'Women’s & Reproductive Wellness Care',
      ],
      image: null,
      linkedinUrl: null,
      instagramUrl: null,
    },
  ] as TherapistItem[],
};

export const BOOKING_DATA = {
  heading: 'Book Your Hospital & Wellness Visit',
  subtitle:
    'Choose a specific Medical Department consultation or standalone Wellness Program — coordinated seamlessly under one roof.',
  visitTypes: [
    'In-Person Hospital Visit',
    'Inpatient Recovery Suite',
    'Video / Telehealth Consultation',
  ],
  backgroundImage: '/images/booking-bg.png',
};

export const FAQ_DATA = {
  heading: 'Everything You Need to Know.',
  subtitle:
    'Clear guidance on medical departments, wellness bookings, insurance coverage, and coordinated care at Awell.',
  image: '/images/faq-hospital.jpg',
  items: [
    {
      question: 'What is the difference between Medical Departments and Wellness Programs?',
      answer:
        'Our 7 Medical Departments (Orthopedics & Neurology, Gastroenterology, Dermatology, Gynecology, Pediatrics, Pulmonology, and Rheumatology) deliver physician-led diagnosis, prescriptions, and clinical treatment. Our Wellness Programs focus on restorative mobility, therapeutic skin barrier rituals, halotherapy sleep recovery, and longevity — available both alongside medical care or booked standalone.',
    },
    {
      question: 'Do I need a referral, and do you accept insurance?',
      answer:
        'Self-referrals are welcome across all 7 clinical departments. We accept major PPO plans for medical visits and diagnostics, while eligible Wellness Programs support HSA/FSA cards and transparent package rates.',
    },
    {
      question: 'What should I bring on my first department consultation?',
      answer:
        'Please bring a valid photo ID, your insurance card, a current medication list, and any recent laboratory results or imaging reports so your specialist can review your complete clinical history.',
    },
    {
      question: 'What are your working days and hours, and how do I reschedule?',
      answer:
        'All days are working days — our clinics and wellness programs operate daily from 6:00 AM to 6:00 PM. You may reschedule anytime by calling +91 75107 33000, +91 97447 33000, or 0495 223 3001 ahead of your visit.',
    },
  ] as FAQItem[],
};

export const FOOTER_DATA = {
  tagline:
    'Discover the physicians, clinicians, and restorative care behind every Awell Wellness Hospital experience.',
  backgroundImage: '/images/footer-bg.png',
  socials: [
    { label: 'TWITTER', href: null },
    { label: 'INSTAGRAM', href: null },
    { label: 'LINKEDIN', href: null },
  ],
};
