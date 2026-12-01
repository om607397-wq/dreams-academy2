export type Language = 'ar' | 'en';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface StatItem {
  id: string;
  value: number;
  prefix: string;
  suffix: string;
  label: BilingualText;
}

export interface MotivationalQuoteItem {
  id: string;
  text: BilingualText;
}

export interface ParentReviewItem {
  id: string;
  imageUrl: string;
  caption: BilingualText;
}

export interface CoachItem {
  id: string;
  name: BilingualText;
  role: BilingualText;
  responsibilities: BilingualText;
  bio: BilingualText;
  imageUrl: string;
}

export interface PlayerItem {
  id: string;
  name: BilingualText;
  ageGroup: BilingualText;
  position: BilingualText;
  jerseyNumber: string;
  imageUrl: string;
}

export interface TeamPhotoItem {
  id: string;
  caption: BilingualText;
  aspect: 'wide' | 'standard' | 'tall';
  imageUrl: string;
}

export type ActivityCategory =
  | 'training'
  | 'matches'
  | 'tournaments'
  | 'events'
  | 'celebrations';

export interface ActivityGalleryItem {
  id: string;
  title: BilingualText;
  caption: BilingualText;
  category: ActivityCategory;
  featured: boolean;
  imageUrl: string;
}

export interface TrainingProgramItem {
  id: string;
  name: BilingualText;
  ageGroup: BilingualText;
  schedule: BilingualText;
  description: BilingualText;
  imageUrl: string;
}

export interface AchievementItem {
  id: string;
  year: string;
  title: BilingualText;
  description: BilingualText;
}

export interface SectionCopy {
  eyebrow: BilingualText;
  title: BilingualText;
  description?: BilingualText;
}

export interface SiteContent {
  general: {
    academyName: BilingualText;
    shortName: BilingualText;
    clubSubtitleEn: string;
    establishedYear: string;
    logoUrl: string;
    slogan: BilingualText;
    siteDescription: BilingualText;
    brandColors: {
      primaryGreen: string;
      secondaryNavy: string;
      steelAccent: string;
    };
  };
  homepage: {
    heroLogoUrl: string;
    headline: BilingualText;
    supportingStatement: BilingualText;
    supportingDescription: BilingualText;
    primaryCta: BilingualText;
    secondaryCta: BilingualText;
    stats: StatItem[];
  };
  motivationalQuotes: MotivationalQuoteItem[];
  about: {
    eyebrow: BilingualText;
    heading: BilingualText;
    intro: BilingualText;
    teamPhotoUrl: string;
    visionTitle: BilingualText;
    visionText: BilingualText;
    missionTitle: BilingualText;
    missionText: BilingualText;
    goalsTitle: BilingualText;
    goalsText: BilingualText;
    visibility: {
      showIntro: boolean;
      showTeamPhoto: boolean;
      showVision: boolean;
      showMission: boolean;
      showGoals: boolean;
    };
  };
  sections: {
    navigation: {
      home: BilingualText;
      about: BilingualText;
      coaches: BilingualText;
      players: BilingualText;
      gallery: BilingualText;
      reviews: BilingualText;
      contact: BilingualText;
      joinCta: BilingualText;
    };
    coaches: SectionCopy;
    players: SectionCopy;
    teamPhotos: SectionCopy;
    gallery: {
      eyebrow: BilingualText;
      title: BilingualText;
    };
    programs: SectionCopy & {
      registerLinkText: BilingualText;
    };
    achievements: SectionCopy;
    reviews: SectionCopy;
    registration: SectionCopy & {
      step1: BilingualText;
      step2: BilingualText;
      submitButtonText: BilingualText;
    };
    contact: {
      eyebrow: BilingualText;
      title: BilingualText;
      mapCardTitle: BilingualText;
    };
    footer: {
      quickLinksTitle: BilingualText;
      contactTitle: BilingualText;
      copyrightNote: BilingualText;
    };
  };
  coaches: CoachItem[];
  players: PlayerItem[];
  teamPhotos: TeamPhotoItem[];
  activitiesGallery: ActivityGalleryItem[];
  trainingPrograms: TrainingProgramItem[];
  achievements: AchievementItem[];
  parentsReviews: ParentReviewItem[];
  contact: {
    whatsappNumber: string;
    phoneNumbers: string[];
    email: string;
    address: BilingualText;
    locationDescription: BilingualText;
    workingHours: BilingualText;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
    socialLinks: {
      facebook: string;
      instagram: string;
      tiktok: string;
    };
  };
}

