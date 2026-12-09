export type PageId =
  | 'home'
  | 'about'
  | 'courses'
  | 'programs'
  | 'achievers'
  | 'gallery'
  | 'admission'
  | 'contact';

export type ThemeMode = 'light' | 'dark';

export type CourseOption = 'NEET' | 'JEE' | 'KCET';
export type ProgramOption = 'Long-Term' | 'Crash Course';
export type PaymentType = 'Full Fee' | 'Seat Registration';
export type PaymentMethod = 'UPI' | 'Card' | 'NetBanking';
export type PaymentGateway = 'cashfree';

export interface EnquiryPrefill {
  course?: CourseOption;
  program?: ProgramOption;
}

export interface CourseDetail {
  id: CourseOption;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  subjects: string[];
  highlights: string[];
  feeLongTerm: number;
  feeCrash: number;
  registrationFee: number;
  feeIncludes: string[];
  image: string;
  imageAlt: string;
  accentGradient: string;
  accentText: string;
  accentBg: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Classrooms' | 'Faculty & Mentoring' | 'Student Activities' | 'Academic Sessions';
  caption: string;
  image: string;
  aspectClass: string;
}

export interface AchieverSlide {
  id: string;
  name: string;
  exam: CourseOption;
  result: string;
  rank: string;
  achievement: string;
  programTrack: ProgramOption;
  image: string;
  imageAlt: string;
  accentText: string;
  accentBorder: string;
}

export interface AdmissionReceipt {
  admissionId: string;
  orderId: string;
  transactionId: string;
  gateway: PaymentGateway;
  paymentMode: 'live' | 'sandbox';
  studentName: string;
  parentName: string;
  parentPhone: string;
  email: string;
  currentClass: string;
  course: CourseOption;
  program: ProgramOption;
  paymentType: PaymentType;
  paymentMethod: PaymentMethod;
  amountPaid: number;
  totalCourseFee: number;
  paidAt: string;
}
