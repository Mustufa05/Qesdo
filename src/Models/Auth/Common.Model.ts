export type UserData = {
    basicInfo: BasicInfo;
    availability: Availability;
    _id: string;
    rating: number;
    dateOfBirth: string;
    areasOfFocus: string[];
    doYouHaveWebsite: boolean;
    howLongHaveYouBeenPracticing: string;
    areYouComfortableWithVideoSessions: boolean;
    doYouHaveInsurance: boolean;
    certificationType: string;
    howMuchDidYourCertificationCost: string;
    instructorWebsite: string;
    certification: CertificationOrInsurance[];
    insurance: CertificationOrInsurance[];
    isFirstServiceAdded: boolean;
    visible: boolean;
    unavailability: Unavailability[];
    createdAt: string;
    updatedAt: string;
    __v: number;
    aboutMe: string;
    tagLine: string;
    status: 'offline' | 'online' | 'away';
    approvalStatus: string;
    isProfileCompleted: boolean;
    bannerPhoto: string;
    profileVideo: string;
    noOfTimesApplied: number;
    isBanned: false;
    adminPushNotifications: PushNotifications;
    adminEmailNotifications: EmailNotifications;
    autoBanCustomer: {
      cancellationDays: number;
      cancellationNumber: number;
      noShowDays: number;
      noShowNumber: number;
      sessionsMissedDays: number;
      sessionsMissedNumber: number;
    };
    autoBanProvider: {
      cancellationDays: number;
      cancellationNumber: number;
      noShowDays: number;
      noShowNumber: number;
      sessionsMissedDays: number;
      sessionsMissedNumber: number;
    };
    settings: SettingsType;
  };
  
  export type NotificationSettings = {
    isEnabled: boolean;
    time: string;
  };
  
  export type Session = {
    startTime: string;
    endTime: string;
    _id: string;
  };
  
  export type Availability = {
    sunday: boolean;
    monday: boolean;
    tuesday: boolean;
    wednesday: boolean;
    thursday: boolean;
    friday: boolean;
    sundaySessions: Session[];
    mondaySessions: Session[];
    tuesdaySessions: Session[];
    wednesdaySessions: Session[];
    thursdaySessions: Session[];
    fridaySessions: Session[];
    delayBetweenSessions: string;
  };
  
  export type PushNotifications = {
    newCustomerSignUp: boolean;
    newProviderSignUp: boolean;
    alertNewSessions: boolean;
    providerCancelSessions: boolean;
    customerCancelSessions: boolean;
    alertNewProviderReview: boolean;
    supportTicketCreated: boolean;
    flaggedReviews: boolean;
    reviewUploadRequest: boolean;
    alertCalendarBooked: number;
  };
  
  export type SettingsType = {
    processorSettings: boolean;
    focuses: boolean;
    notifications: boolean;
    sessions: boolean;
    messages: boolean;
    recordings: boolean;
    billings: boolean;
    reviews: boolean;
    adminUsers: boolean;
    autoBan: boolean;
    appLayout: boolean;
    policies: boolean;
  };
  
  export type EmailNotifications = {
    newCustomerSignUp: boolean;
    newProviderSignUp: boolean;
    alertNewSessions: boolean;
    providerCancelSessions: boolean;
    customerCancelSessions: boolean;
    alertNewProviderReview: boolean;
    supportTicketCreated: boolean;
    flaggedReviews: boolean;
    reviewUploadRequest: boolean;
    alertCalendarBooked: number;
  };
  
  export type Unavailability = {
    date: string;
    startTime: string;
    endTime: string;
    unavailableAllDay: boolean;
    _id: string;
  };
  
  export type CertificationOrInsurance = {
    image: string;
    _id: string;
  };
  
  export type BasicInfo = {
    userName: string;
    firstName: string;
    lastName: string;
    countryCode: string;
    mobileNumber: string;
    role: 'admin';
    email: string;
    deviceId: string;
    deviceType: string;
    image: string;
    token: string;
  };
  