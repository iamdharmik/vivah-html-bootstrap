export type TemplateId = string;

export type TemplateCategory = 'all' | 'royal' | 'modern' | 'traditional';

export type LanguageCode = 'en' | 'hi' | 'gu' | 'mr';

export type PlanType = 'single_80' | 'edit3_200';

export type EmblemType = 'om' | 'ganesha' | 'swastik' | 'floral' | 'none';

export type PhotoShape = 'rounded' | 'circle' | 'square';

export type FontStyle = 'serif' | 'sans';

export interface CustomField {
  id: string;
  section: 'personal' | 'career' | 'family' | 'contact';
  label: string;
  value: string;
}

export interface BiodataFormData {
  templateId: TemplateId;
  language: LanguageCode;
  emblem: EmblemType;
  invocation: string;
  documentTitle: string;
  accentColorOverride: string;
  fontStyle: FontStyle;
  showPhoto: boolean;
  photoShape: PhotoShape;
  photoDataUrl: string;

  // Personal & Horoscope
  fullName: string;
  dob: string;
  birthTime: string;
  birthPlace: string;
  rashiGothra: string;
  height: string;
  complexion: string;
  bloodGroup: string;
  manglik: string;
  diet: string;
  religionCaste: string;
  hobbies: string;
  languagesKnown: string;

  // Education & Career
  education: string;
  college: string;
  occupation: string;
  employer: string;
  workLocation: string;
  annualIncome: string;

  // Family Background
  showFamilySection: boolean;
  fatherName: string;
  motherName: string;
  siblings: string;
  familyWealth: string;
  nativePlace: string;

  // Partner Expectations
  showPartnerExpectations: boolean;
  partnerExpectations: string;

  // Contact Details
  showContactSection: boolean;
  contactPhone: string;
  parentPhone: string;
  address: string;
  email: string;

  removedFields: string[];
  customFields: CustomField[];
}

export type TemplateLayoutVariant =
  | 'royal-maroon-gold'
  | 'blush-floral'
  | 'ivory-gold-scroll'
  | 'midnight-teal-mandala';

export interface TemplateConfig {
  id: TemplateId;
  name: string;
  subtitle: string;
  badge: string;
  category: Exclude<TemplateCategory, 'all'>;
  description: string;
  layoutVariant?: TemplateLayoutVariant;
  isDarkTheme?: boolean;
  primaryColor: string;
  secondaryColor: string;
  surfaceTint: string;
  borderColor: string;
  textColor?: string;
  labelColor?: string;
  headingAlign?: 'left' | 'center';
  photoPosition?: 'top-right' | 'top-center';
  defaultPhotoShape?: PhotoShape;
  defaultInvocation: string;
  defaultTitle: string;
  defaultEmblem: EmblemType;
  borderStyle: 'double' | 'ornate' | 'minimal' | 'geometric' | 'none';
  showOmWatermark: boolean;
  isPublic?: boolean;
  isCustom?: boolean;
  isReadyMade?: boolean;
  backgroundImageUrl?: string;
  createdAt?: string;
}

export interface EditHistoryEntry {
  timestamp: string;
  action: 'created' | 'downloaded' | 'edited_and_downloaded' | 'upgraded_to_3_edits';
  templateId: TemplateId;
  note: string;
}

export interface SavedBiodataRecord {
  passCode: string;
  plan: PlanType;
  amountPaid: number;
  downloadsRemaining: number;
  editsRemaining: number;
  maxEdits: number;
  paymentMethod: 'upi' | 'card' | 'netbanking';
  transactionId: string;
  createdAt: string;
  updatedAt: string;
  biodata: BiodataFormData;
  history: EditHistoryEntry[];
}
