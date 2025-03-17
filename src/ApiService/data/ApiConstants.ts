export const ENDPOINTS = {
  login: '/user/login',
  myDetail: '/admin/details',
  getAdmin: '/admin',
  addAdmin: '/admin/add',
  editAdmin: '/admin/edit',
  deleteAdmin: '/admin/delete',

  // cms
  TermsAndConditions: '/admin/policy/terms-and-conditions',
  UpdateTermsAndConditions: '/admin/policy/update',
  CancellationPolicy: '/admin/policy/cancellation-policy',

  // Focus
  addFocus: '/admin/focus/add',
  updateFocusOrder: '/admin/focus/update/order',
  deleteFocus: '/admin/focus/delete',
  getFocus: '/admin/focus',

  // Tickets
  GetTicket: '/admin/ticket',
  TicketAddInternalNotes: '/admin/ticket/internal-notes/add',
  TicketGetInternalNotes: '/admin/ticket/internal-notes/get',
  ReplyTicket: '/ticket/reply',
  OpenTicket: '/ticket/open',
  CloseTicket: '/ticket/close',

  // Media Upload
  MediaUpload: '/user/upload/media',

  // Ticket Internal
  GetInternalNotes: '/admin/ticket/internal-notes/get',
  AddInternalNotes: '/admin/ticket/internal-notes/add',

  // Dashboard
  Dashboard: '/admin/dashboard',

  // Customer
  GetCustomer: '/admin/customer',
  GetCustomerDetails: '/admin/customer/details',
  GetCustomerInternalNotes: '/admin/customer/internal-notes',
  GetCustomerInternalNotesAll: '/admin/customer/internal-notes/all',
  CustomerBookings: '/admin/customer/bookings',
  GetCustomerReviews: '/admin/customer/reviews',
  billings: '/admin/customer-billing',

  // BanUnban
  BanUnban: '/admin/provider/ban/unban',

  // Provider
  GetProvider: '/admin/provider',
  GetProviderDetails: '/admin/provider/details',
  GetProviderApplication: '/admin/provider/application',
  ApproveDenyProvider: '/admin/provider/approve/deny',
  ProviderAvailability: '/admin/provider/availability/unavailability',
  GetProviderInternalNotes: '/admin/provider/internal-notes',
  ProviderProfile: '/admin/provider/profile',
  ProviderBookings: '/admin/provider/bookings',
  GetAllProviderNotes: '/admin/provider/internal-notes/all',
  ProviderBilling: '/admin/billing',

  // Admin Note
  AddAdminNote: '/admin/provider/note/add',
  GetAdminNote: '/admin/provider/notes',

  //ReviewRequest
  ReviewRequest: '/admin/provider/review-requests',
  RequestCompleteDeny: '/admin/provider/review-upload-request/complete/deny',
  ProviderList: '/admin/provider/provider-list',
  UploadReviews: '/admin/provider/upload-reviews',
  DeleteReview: '/admin/provider/delete-review',

  // Admin Notificaiton
  NotificationSettingsUpdate: '/admin/notification-settings/update',

  // AutoBan
  UpdateAutoBan: '/admin/autoban-settings/update',
  GetAutoBan: '/admin/autoban-settings',

  // App Layout
  GetLayoutSetting: '/admin/applayout-settings',
  UpdateLayoutSetting: '/admin/applayout-settings/update',

  GetProvidersWithStatus: '/admin/provider/provider-status-list',
  GetCustomerWithStatus: '/admin/customer/customer-status-list',

  // Notificaiton Send
  SendNotificaiton: '/user/send-notification',

  // Billing
  AllUsers: '/admin/all-user',

  AllBooking: '/admin/all-booking',
};
