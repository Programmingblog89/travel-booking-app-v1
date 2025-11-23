// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/change-password',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  TRAIN: {
    SEARCH: '/trains/search',
    AVAILABILITY: '/trains/availability',
    BOOK: '/trains/book',
    BOOKINGS: '/trains/bookings',
    CANCEL: '/trains/cancel',
    PNR_STATUS: '/trains/pnr-status',
  },
  FLIGHT: {
    SEARCH: '/flights/search',
    BOOK: '/flights/book',
    BOOKINGS: '/flights/bookings',
    CANCEL: '/flights/cancel',
  },
  BUS: {
    SEARCH: '/buses/search',
    BOOK: '/buses/book',
    BOOKINGS: '/buses/bookings',
    CANCEL: '/buses/cancel',
  },
  METRO: {
    CITIES: '/metro/cities',
    STATIONS: '/metro/stations',
    FARE: '/metro/fare',
    BOOK: '/metro/book',
    BOOKINGS: '/metro/bookings',
  },
  HOTEL: {
    SEARCH: '/hotels/search',
    DETAILS: '/hotels/details',
    BOOK: '/hotels/book',
    BOOKINGS: '/hotels/bookings',
    CANCEL: '/hotels/cancel',
  },
  RECHARGE: {
    OPERATORS: '/recharge/operators',
    PLANS: '/recharge/plans',
    PROCESS: '/recharge/process',
    HISTORY: '/recharge/history',
  },
  BILL_PAYMENT: {
    PROVIDERS: '/bills/providers',
    FETCH_BILL: '/bills/fetch',
    PAY: '/bills/pay',
    HISTORY: '/bills/history',
  },
};

// Train Classes
export const TRAIN_CLASSES = [
  { value: 'all', label: 'All Classes' },
  { value: '1A', label: 'First AC (1A)' },
  { value: '2A', label: 'Second AC (2A)' },
  { value: '3A', label: 'Third AC (3A)' },
  { value: 'SL', label: 'Sleeper (SL)' },
  { value: '2S', label: 'Second Sitting (2S)' },
  { value: 'CC', label: 'AC Chair Car (CC)' },
  { value: 'EC', label: 'Executive Chair Car (EC)' },
];

// Train Quotas
export const TRAIN_QUOTAS = [
  { value: 'general', label: 'General' },
  { value: 'ladies', label: 'Ladies' },
  { value: 'tatkal', label: 'Tatkal' },
  { value: 'premium_tatkal', label: 'Premium Tatkal' },
  { value: 'lower_berth', label: 'Lower Berth/Sr.Citizen' },
  { value: 'disability', label: 'Person with Disability' },
];

// Flight Classes
export const FLIGHT_CLASSES = [
  { value: 'economy', label: 'Economy' },
  { value: 'premium_economy', label: 'Premium Economy' },
  { value: 'business', label: 'Business Class' },
  { value: 'first', label: 'First Class' },
];

// Trip Types
export const TRIP_TYPES = [
  { value: 'oneWay', label: 'One Way' },
  { value: 'roundTrip', label: 'Round Trip' },
];

// Mobile Operators
export const MOBILE_OPERATORS = [
  { value: 'airtel', label: 'Airtel', logo: '🔴' },
  { value: 'jio', label: 'Jio', logo: '🔵' },
  { value: 'vi', label: 'Vi (Vodafone Idea)', logo: '🟣' },
  { value: 'bsnl', label: 'BSNL', logo: '🟡' },
  { value: 'mtnl', label: 'MTNL', logo: '🟢' },
];

// Recharge Types
export const RECHARGE_TYPES = [
  { value: 'prepaid', label: 'Prepaid' },
  { value: 'postpaid', label: 'Postpaid' },
];

// Bill Categories
export const BILL_CATEGORIES = [
  { id: 'electricity', name: 'Electricity', icon: '⚡', color: '#f59e0b' },
  { id: 'gas', name: 'Gas', icon: '🔥', color: '#ef4444' },
  { id: 'water', name: 'Water', icon: '💧', color: '#3b82f6' },
  { id: 'broadband', name: 'Broadband', icon: '🌐', color: '#8b5cf6' },
  { id: 'dth', name: 'DTH', icon: '📺', color: '#ec4899' },
  { id: 'landline', name: 'Landline', icon: '☎️', color: '#10b981' },
  { id: 'insurance', name: 'Insurance', icon: '🛡️', color: '#06b6d4' },
  { id: 'loan', name: 'Loan EMI', icon: '💳', color: '#f97316' },
];

// Booking Status
export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
  FAILED: 'failed',
};

// Payment Methods
export const PAYMENT_METHODS = [
  { value: 'card', label: 'Credit/Debit Card', icon: '💳' },
  { value: 'upi', label: 'UPI', icon: '📱' },
  { value: 'netbanking', label: 'Net Banking', icon: '🏦' },
  { value: 'wallet', label: 'Wallet', icon: '👛' },
];

// Indian States
export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

// Metro Cities
export const METRO_CITIES = [
  { id: 'delhi', name: 'Delhi Metro', code: 'DEL' },
  { id: 'mumbai', name: 'Mumbai Metro', code: 'MUM' },
  { id: 'bangalore', name: 'Bangalore Metro', code: 'BLR' },
  { id: 'chennai', name: 'Chennai Metro', code: 'MAA' },
  { id: 'hyderabad', name: 'Hyderabad Metro', code: 'HYD' },
  { id: 'kolkata', name: 'Kolkata Metro', code: 'CCU' },
  { id: 'kochi', name: 'Kochi Metro', code: 'COK' },
  { id: 'lucknow', name: 'Lucknow Metro', code: 'LKO' },
  { id: 'jaipur', name: 'Jaipur Metro', code: 'JAI' },
  { id: 'nagpur', name: 'Nagpur Metro', code: 'NAG' },
];

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'DD MMM YYYY',
  API: 'YYYY-MM-DD',
  DATETIME: 'DD MMM YYYY, HH:mm',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
};

// Toast Messages
export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGIN_FAILED: 'Login failed. Please check your credentials.',
  REGISTER_SUCCESS: 'Registration successful! Welcome to TravelHub!',
  REGISTER_FAILED: 'Registration failed. Please try again.',
  BOOKING_SUCCESS: 'Booking confirmed successfully!',
  BOOKING_FAILED: 'Booking failed. Please try again.',
  CANCEL_SUCCESS: 'Booking cancelled successfully!',
  CANCEL_FAILED: 'Cancellation failed. Please try again.',
  PAYMENT_SUCCESS: 'Payment completed successfully!',
  PAYMENT_FAILED: 'Payment failed. Please try again.',
  PROFILE_UPDATE_SUCCESS: 'Profile updated successfully!',
  PROFILE_UPDATE_FAILED: 'Profile update failed. Please try again.',
};

// Validation Messages
export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Invalid email address',
  INVALID_PHONE: 'Invalid phone number',
  PASSWORD_MIN_LENGTH: 'Password must be at least 6 characters',
  PASSWORD_MISMATCH: 'Passwords do not match',
  INVALID_DATE: 'Invalid date',
  INVALID_NUMBER: 'Invalid number',
};

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
};

// Regex Patterns
export const REGEX_PATTERNS = {
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  PHONE: /^[0-9]{10}$/,
  PAN: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
  AADHAR: /^[0-9]{12}$/,
  IFSC: /^[A-Z]{4}0[A-Z0-9]{6}$/,
  PIN_CODE: /^[0-9]{6}$/,
};

export default {
  API_ENDPOINTS,
  TRAIN_CLASSES,
  TRAIN_QUOTAS,
  FLIGHT_CLASSES,
  TRIP_TYPES,
  MOBILE_OPERATORS,
  RECHARGE_TYPES,
  BILL_CATEGORIES,
  BOOKING_STATUS,
  PAYMENT_METHODS,
  INDIAN_STATES,
  METRO_CITIES,
  DATE_FORMATS,
  PAGINATION,
  TOAST_MESSAGES,
  VALIDATION_MESSAGES,
  FILE_UPLOAD,
  REGEX_PATTERNS,
};
