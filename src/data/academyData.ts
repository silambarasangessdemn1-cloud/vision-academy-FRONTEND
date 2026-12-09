import {
  AchieverSlide,
  CourseDetail,
  CourseOption,
  GalleryItem,
  PageId,
  PaymentType,
  ProgramOption,
} from '../types';

export const ACADEMY_INFO = {
  name: 'VISION ACADEMY',
  tagline: 'Learn Today, Lead Tomorrow',
  experienceYears: 15,
  locationCity: 'Chitradurga',
  locationState: 'Karnataka',
  locationDisplay: 'Chitradurga, Karnataka',
  phoneDisplay: '+91 87924 18789',
  phoneHref: 'tel:+918792418789',
  email: 'visionacademycta@gmail.com',
  emailHref: 'mailto:visionacademycta@gmail.com',
  whatsappNumber: '918792418789',
  whatsappBaseUrl: 'https://wa.me/918792418789',
  whatsappDefaultMessage:
    'Hello Vision Academy (Chitradurga), I am interested in your NEET / JEE / KCET coaching courses. Please share the course details.',
  logoPath: '/assets/aistudio/image_107d7b88-Photoroom_ac7f8768.png',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || ACADEMY_INFO.whatsappDefaultMessage);
  return `${ACADEMY_INFO.whatsappBaseUrl}?text=${text}`;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const PAGE_SEO: Record<PageId, {title: string; description: string}> = {
  home: {
    title: 'Vision Academy – NEET, JEE & KCET Coaching | Chitradurga, Karnataka',
    description:
      'Build your future with Vision Academy in Chitradurga, Karnataka. 15 years of experience in NEET, JEE, and KCET coaching with Long-Term and Crash Course programs.',
  },
  about: {
    title: 'About Vision Academy – Chitradurga, Karnataka | 15 Years of Excellence',
    description:
      'Learn about Vision Academy in Chitradurga, Karnataka: 15 years of student-focused guidance, structured learning, and competitive exam preparation for NEET, JEE, and KCET.',
  },
  courses: {
    title: 'Courses & Academic Tracks – NEET, JEE & KCET | Vision Academy',
    description:
      'Explore NEET, JEE, and KCET coaching courses at Vision Academy, Chitradurga with Long-Term and Crash Course programs.',
  },
  programs: {
    title: 'Long-Term & Crash Courses – NEET, JEE & KCET | Vision Academy',
    description:
      'Compare Long-Term Programs and Crash Courses at Vision Academy, Chitradurga with structured coaching schedules.',
  },
  achievers: {
    title: 'Student Results & Achievers – NEET, JEE & KCET | Vision Academy',
    description:
      'Explore Vision Academy student results, top ranks, and examination achievements across NEET, JEE, and KCET in Chitradurga, Karnataka.',
  },
  gallery: {
    title: 'Campus & Classroom Gallery | Vision Academy Chitradurga',
    description:
      'View classrooms, faculty mentoring sessions, student learning activities, and the academic environment at Vision Academy in Chitradurga, Karnataka.',
  },
  admission: {
    title: 'Online Admission & Payment | Vision Academy Chitradurga',
    description:
      'Apply online for NEET, JEE, and KCET coaching at Vision Academy, Chitradurga. Complete student registration and fee payment securely via Cashfree Payments.',
  },
  contact: {
    title: 'Contact & Admissions Enquiry | Vision Academy Chitradurga',
    description:
      'Enquire about NEET, JEE, and KCET admissions at Vision Academy, Chitradurga, Karnataka. Call +91 87924 18789 or connect via WhatsApp.',
  },
};

export const IMAGES = {
  heroStudents: '/src/assets/images/hero_students_studying_1795262705816.jpg',
  aboutFaculty: '/src/assets/images/about_classroom_faculty_1795262706309.jpg',
  courseNeet: '/src/assets/images/course_neet_medical_1795262705840.jpg',
  courseJee: '/src/assets/images/course_jee_engineering_1795262705874.jpg',
  courseKcet: '/src/assets/images/course_kcet_prep_1795262706067.jpg',
  gallerySession: '/src/assets/images/gallery_coaching_session_1795262705064.jpg',
  chitradurgaFort: '/src/assets/images/chitradurga_fort_vista_1795501070681.jpg',
  chitradurgaCampus: '/src/assets/images/chitradurga_city_campus_1795501071483.jpg',
  achieverNeetGirl: '/src/assets/images/achiever_medical_neet_1795501070472.jpg',
  achieverJeeBoy: '/src/assets/images/achiever_engineering_jee_1795501072337.jpg',
  achieverKcetGirl: '/src/assets/images/achiever_kcet_topper_1795501070645.jpg',
  achieverNeetBoy: '/src/assets/images/achiever_neet_scholar_1795501074105.jpg',
};

export const ACHIEVERS_SLIDESHOW: AchieverSlide[] = [
  {
    id: 'ach-1',
    name: 'Ananya Deshpande',
    exam: 'NEET',
    result: '668 / 720 Marks',
    rank: 'AIR 1,842 · State Merit Top 1%',
    achievement: 'Secured Government Medical College admission through disciplined NCERT & mock test mastery.',
    programTrack: 'Long-Term',
    image: IMAGES.achieverNeetGirl,
    imageAlt: 'Vision Academy NEET achiever Ananya Deshpande portrait',
    accentText: 'text-[#0284C7] dark:text-sky-400',
    accentBorder: 'border-sky-200 dark:border-sky-900/60',
  },
  {
    id: 'ach-2',
    name: 'Karthik Gowda',
    exam: 'JEE',
    result: '99.18 Percentile',
    rank: 'JEE Main Top Qualifier',
    achievement: 'Excelled in Physics mechanics & Calculus problem-solving in the Long-Term Engineering batch.',
    programTrack: 'Long-Term',
    image: IMAGES.achieverJeeBoy,
    imageAlt: 'Vision Academy JEE achiever Karthik Gowda portrait',
    accentText: 'text-[#D41922] dark:text-red-400',
    accentBorder: 'border-red-200 dark:border-red-900/60',
  },
  {
    id: 'ach-3',
    name: 'Meghana Kulkarni',
    exam: 'KCET',
    result: 'Rank 314 (Engineering)',
    rank: '97.4% PCM Board & CET Aggregate',
    achievement: 'Completed intensive speed-accuracy OMR drills and revision modules during final-stage coaching.',
    programTrack: 'Crash Course',
    image: IMAGES.achieverKcetGirl,
    imageAlt: 'Vision Academy KCET achiever Meghana Kulkarni portrait',
    accentText: 'text-[#D97706] dark:text-amber-400',
    accentBorder: 'border-amber-200 dark:border-amber-900/60',
  },
  {
    id: 'ach-4',
    name: 'Rohan Patil',
    exam: 'NEET',
    result: '645 / 720 Marks',
    rank: 'State Medical Merit Qualifier',
    achievement: 'Boosted Biology & Organic Chemistry accuracy through targeted faculty doubt-clearing mentoring.',
    programTrack: 'Long-Term',
    image: IMAGES.achieverNeetBoy,
    imageAlt: 'Vision Academy NEET scholar Rohan Patil portrait',
    accentText: 'text-[#0284C7] dark:text-sky-400',
    accentBorder: 'border-sky-200 dark:border-sky-900/60',
  },
];

export const COURSES: CourseDetail[] = [
  {
    id: 'NEET',
    number: 'Course 01',
    title: 'NEET',
    subtitle: 'Medical Entrance Examination Preparation',
    description:
      'Dedicated medical entrance coaching built around deep conceptual clarity in Physics, Chemistry, and Biology with regular examination-pattern practice.',
    subjects: ['Physics', 'Chemistry', 'Biology'],
    highlights: [
      'Medical entrance examination preparation',
      'Physics, Chemistry and Biology coverage',
      'Conceptual learning and regular practice',
      'Available in Long-Term & Crash Course tracks',
    ],
    feeLongTerm: 45000,
    feeCrash: 15000,
    registrationFee: 2000,
    feeIncludes: ['Printed study modules', 'Chapter-wise & full mock tests', 'Faculty doubt-clearing support'],
    image: IMAGES.courseNeet,
    imageAlt: 'Pre-medical NEET students studying biology and anatomy with a microscope at Vision Academy',
    accentGradient: 'from-[#0284C7] to-[#0EA5E9]',
    accentText: 'text-[#0284C7] dark:text-sky-400',
    accentBg: 'bg-sky-50 dark:bg-sky-950/40',
  },
  {
    id: 'JEE',
    number: 'Course 02',
    title: 'JEE',
    subtitle: 'Engineering Entrance Examination Preparation',
    description:
      'Analytical and problem-solving focused engineering entrance preparation across Physics, Chemistry, and Mathematics to build strong quantitative foundations.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    highlights: [
      'Engineering entrance examination preparation',
      'Physics, Chemistry and Mathematics coverage',
      'Problem-solving and conceptual understanding',
      'Available in Long-Term & Crash Course tracks',
    ],
    feeLongTerm: 48000,
    feeCrash: 16000,
    registrationFee: 2000,
    feeIncludes: ['Concept & problem workbooks', 'Periodic practice assessments', 'Faculty mentoring sessions'],
    image: IMAGES.courseJee,
    imageAlt: 'Engineering JEE aspirants solving mathematics and physics mechanics problems in notebooks',
    accentGradient: 'from-[#B91C1C] to-[#D41922]',
    accentText: 'text-[#D41922] dark:text-red-400',
    accentBg: 'bg-red-50 dark:bg-red-950/40',
  },
  {
    id: 'KCET',
    number: 'Course 03',
    title: 'KCET',
    subtitle: 'Karnataka Common Entrance Test Preparation',
    description:
      'Structured Karnataka CET preparation tailored to your chosen stream, emphasizing accuracy, speed, and examination-focused practice.',
    subjects: ['Physics', 'Chemistry', 'Mathematics / Biology'],
    highlights: [
      'Karnataka Common Entrance Test preparation',
      'Physics, Chemistry, Mathematics and Biology as applicable to chosen stream',
      'Examination-focused practice and revision',
      'Available in Long-Term & Crash Course tracks',
    ],
    feeLongTerm: 32000,
    feeCrash: 12000,
    registrationFee: 2000,
    feeIncludes: ['KCET practice booklets', 'Timed OMR & objective drills', 'Revision & exam guidance'],
    image: IMAGES.courseKcet,
    imageAlt: 'Students in a bright KCET preparation classroom completing structured practice modules',
    accentGradient: 'from-[#D97706] to-[#F59E0B]',
    accentText: 'text-[#D97706] dark:text-amber-400',
    accentBg: 'bg-amber-50 dark:bg-amber-950/40',
  },
];

export function getCourseFee(courseId: CourseOption, program: ProgramOption): number {
  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];
  return program === 'Long-Term' ? course.feeLongTerm : course.feeCrash;
}

export interface CourseProductMetadata {
  productId: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  course: CourseOption;
  program: ProgramOption;
  paymentType: PaymentType;
  unitPriceINR: number;
  fullCourseFeeINR: number;
  currency: 'INR';
}

export function getCourseProduct(
  courseId: CourseOption,
  program: ProgramOption,
  paymentType: PaymentType,
): CourseProductMetadata {
  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];
  const fullCourseFeeINR = getCourseFee(courseId, program);
  const unitPriceINR =
    paymentType === 'Seat Registration' ? course.registrationFee : fullCourseFeeINR;
  const programSlug = program === 'Crash Course' ? 'CRASH' : 'LONGTERM';
  const planSlug = paymentType === 'Seat Registration' ? 'REG' : 'FULL';
  const sku = `VA-${course.id}-${programSlug}-${planSlug}`;

  return {
    productId: sku,
    sku,
    name: `${course.title} ${program} Coaching (${paymentType})`,
    description: `${course.subtitle} — ${course.subjects.join(', ')}`,
    category: 'Educational Coaching Course',
    course: course.id,
    program,
    paymentType,
    unitPriceINR,
    fullCourseFeeINR,
    currency: 'INR',
  };
}

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'experience',
    title: '15 Years of Experience',
    description:
      'Over a decade and a half of dedicated academic coaching and competitive examination mentoring in Chitradurga.',
    tone: 'navy',
  },
  {
    id: 'exams',
    title: 'NEET, JEE & KCET Preparation',
    description:
      'Stream-specific coaching pathways tailored to medical, engineering, and Karnataka CET aspirants.',
    tone: 'royal',
  },
  {
    id: 'long-term',
    title: 'Long-Term Coaching',
    description:
      'Extended academic schedules designed for systematic subject-wise mastery and concept development.',
    tone: 'sky',
  },
  {
    id: 'crash',
    title: 'Crash Course Coaching',
    description:
      'Intensive revision batches focused on high-priority topics, rapid concept recall, and practice.',
    tone: 'amber',
  },
  {
    id: 'learning',
    title: 'Focused Academic Learning',
    description:
      'Distraction-free classrooms and concept-first instruction that strengthen core fundamentals.',
    tone: 'royal',
  },
  {
    id: 'structured',
    title: 'Structured Examination Preparation',
    description:
      'Disciplined study plans, regular practice sessions, and continuous academic guidance.',
    tone: 'sky',
  },
] as const;

export const ABOUT_WHY_CHOOSE = [
  {
    title: '15 Years of Experience',
    description: 'Established academic continuity in Chitradurga guiding students toward competitive entrance readiness.',
  },
  {
    title: 'Focused Exam Preparation',
    description: 'Curriculum aligned directly with NEET, JEE, and KCET examination patterns.',
  },
  {
    title: 'Structured Learning',
    description: 'Step-by-step subject progression built on clarity before speed.',
  },
  {
    title: 'Long-Term & Crash Courses',
    description: 'Flexible coaching tracks to match both early foundation learners and final-stretch revisers.',
  },
  {
    title: 'Academic Guidance',
    description: 'Accessible faculty mentorship to resolve conceptual doubts and refine study habits.',
  },
  {
    title: 'Student-Focused Approach',
    description: 'Supportive classroom culture focused on individual understanding and steady confidence.',
  },
];

export const PROGRAM_DETAILS = {
  longTerm: {
    id: 'Long-Term' as const,
    title: 'Long-Term Program',
    subtitle: 'Comprehensive Foundation & Extended Preparation',
    summary:
      'Designed for students seeking thorough, unhurried mastery across every chapter of Physics, Chemistry, Biology, and Mathematics.',
    points: [
      'Extended preparation schedule',
      'Systematic subject-wise learning',
      'Concept development from fundamentals',
      'Regular practice and revision cycles',
      'Continuous examination preparation guidance',
    ],
  },
  crashCourse: {
    id: 'Crash Course' as const,
    title: 'Crash Course',
    subtitle: 'Intensive Revision & Exam Readiness',
    summary:
      'Engineered for focused final-phase preparation, consolidating core concepts and sharpening examination practice.',
    points: [
      'Intensive examination preparation',
      'Important topic revision',
      'Practice-oriented learning sessions',
      'Quick concept revision frameworks',
      'Focused exam preparation guidance',
    ],
  },
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Focused Study Hall Environment',
    category: 'Classrooms',
    caption: 'Students engaging in quiet, structured self-study and problem solving across NCERT and reference modules.',
    image: IMAGES.heroStudents,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    title: 'Faculty Concept Instruction',
    category: 'Faculty & Mentoring',
    caption: 'Senior faculty breaking down mechanics and projectile motion step by step on a glass whiteboard.',
    image: IMAGES.aboutFaculty,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    title: 'NEET Biology & Anatomy Study',
    category: 'Student Activities',
    caption: 'Medical entrance aspirants collaborating over human anatomy diagrams and laboratory observation.',
    image: IMAGES.courseNeet,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'JEE Quantitative Problem Solving',
    category: 'Student Activities',
    caption: 'Engineering entrance batch working through calculus and physics numericals in structured notebooks.',
    image: IMAGES.courseJee,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'KCET Practice & Test Preparation',
    category: 'Academic Sessions',
    caption: 'Timed classroom practice booklets helping students strengthen accuracy and examination pacing.',
    image: IMAGES.courseKcet,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Interactive Doubt-Clearing Session',
    category: 'Faculty & Mentoring',
    caption: 'Small-group faculty mentoring table dedicated to clarifying challenging scientific concepts.',
    image: IMAGES.gallerySession,
    aspectClass: 'aspect-[4/3]',
  },
];
