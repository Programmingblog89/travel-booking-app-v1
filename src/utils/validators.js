import * as Yup from 'yup';

/**
 * Login Form Validation Schema
 */
export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

/**
 * Registration Form Validation Schema
 */
export const registerValidationSchema = Yup.object({
  name: Yup.string()
    .min(3, 'Name must be at least 3 characters')
    .max(50, 'Name must not exceed 50 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  phone: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Phone number must be 10 digits starting with 6-9')
    .required('Phone number is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase, one lowercase, and one number'
    )
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required'),
  termsAccepted: Yup.boolean()
    .oneOf([true], 'You must accept the terms and conditions')
    .required('You must accept the terms and conditions'),
});

/**
 * Profile Update Validation Schema
 */
export const profileValidationSchema = Yup.object({
  name: Yup.string()
    .min(3, 'Name must be at least 3 characters')
    .max(50, 'Name must not exceed 50 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  phone: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Phone number must be 10 digits starting with 6-9')
    .required('Phone number is required'),
  address: Yup.string().max(200, 'Address must not exceed 200 characters'),
  city: Yup.string().max(50, 'City must not exceed 50 characters'),
  state: Yup.string().max(50, 'State must not exceed 50 characters'),
  pinCode: Yup.string()
    .matches(/^[0-9]{6}$/, 'PIN code must be 6 digits')
    .nullable(),
});

/**
 * Change Password Validation Schema
 */
export const changePasswordValidationSchema = Yup.object({
  currentPassword: Yup.string().required('Current password is required'),
  newPassword: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase, one lowercase, and one number'
    )
    .notOneOf(
      [Yup.ref('currentPassword')],
      'New password must be different from current password'
    )
    .required('New password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
    .required('Confirm password is required'),
});

/**
 * Train Search Validation Schema
 */
export const trainSearchValidationSchema = Yup.object({
  from: Yup.string().required('Source station is required'),
  to: Yup.string()
    .required('Destination station is required')
    .notOneOf([Yup.ref('from')], 'Destination must be different from source'),
  date: Yup.date()
    .min(new Date(), 'Date cannot be in the past')
    .required('Travel date is required'),
  class: Yup.string().required('Class is required'),
  quota: Yup.string().required('Quota is required'),
});

/**
 * Flight Search Validation Schema
 */
export const flightSearchValidationSchema = Yup.object({
  from: Yup.string().required('Source city is required'),
  to: Yup.string()
    .required('Destination city is required')
    .notOneOf([Yup.ref('from')], 'Destination must be different from source'),
  departDate: Yup.date()
    .min(new Date(), 'Date cannot be in the past')
    .required('Departure date is required'),
  returnDate: Yup.date()
    .when('tripType', {
      is: 'roundTrip',
      then: (schema) => schema
        .min(Yup.ref('departDate'), 'Return date must be after departure date')
        .required('Return date is required for round trip'),
    })
    .nullable(),
  tripType: Yup.string().required('Trip type is required'),
  class: Yup.string().required('Class is required'),
});

/**
 * Bus Search Validation Schema
 */
export const busSearchValidationSchema = Yup.object({
  from: Yup.string().required('Source city is required'),
  to: Yup.string()
    .required('Destination city is required')
    .notOneOf([Yup.ref('from')], 'Destination must be different from source'),
  date: Yup.date()
    .min(new Date(), 'Date cannot be in the past')
    .required('Travel date is required'),
});

/**
 * Metro Search Validation Schema
 */
export const metroSearchValidationSchema = Yup.object({
  city: Yup.string().required('City is required'),
  from: Yup.string().required('Source station is required'),
  to: Yup.string()
    .required('Destination station is required')
    .notOneOf([Yup.ref('from')], 'Destination must be different from source'),
});

/**
 * Hotel Search Validation Schema
 */
export const hotelSearchValidationSchema = Yup.object({
  city: Yup.string().required('City is required'),
  checkIn: Yup.date()
    .min(new Date(), 'Check-in date cannot be in the past')
    .required('Check-in date is required'),
  checkOut: Yup.date()
    .min(Yup.ref('checkIn'), 'Check-out date must be after check-in date')
    .required('Check-out date is required'),
  rooms: Yup.number()
    .min(1, 'At least 1 room is required')
    .max(10, 'Maximum 10 rooms allowed')
    .required('Number of rooms is required'),
  guests: Yup.number()
    .min(1, 'At least 1 guest is required')
    .max(50, 'Maximum 50 guests allowed')
    .required('Number of guests is required'),
});

/**
 * Mobile Recharge Validation Schema
 */
export const rechargeValidationSchema = Yup.object({
  mobileNumber: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Invalid mobile number')
    .required('Mobile number is required'),
  operator: Yup.string().required('Operator is required'),
  circle: Yup.string().required('Circle is required'),
  amount: Yup.number()
    .min(10, 'Minimum recharge amount is ₹10')
    .max(10000, 'Maximum recharge amount is ₹10,000')
    .required('Amount is required'),
  type: Yup.string().required('Recharge type is required'),
});

/**
 * Bill Payment Validation Schema
 */
export const billPaymentValidationSchema = Yup.object({
  billType: Yup.string().required('Bill type is required'),
  serviceProvider: Yup.string().required('Service provider is required'),
  consumerNumber: Yup.string()
    .min(5, 'Consumer number must be at least 5 characters')
    .max(20, 'Consumer number must not exceed 20 characters')
    .required('Consumer number is required'),
  amount: Yup.number()
    .min(1, 'Amount must be greater than 0')
    .max(100000, 'Maximum payment amount is ₹1,00,000')
    .required('Amount is required'),
});

/**
 * Passenger Details Validation Schema
 */
export const passengerValidationSchema = Yup.object({
  name: Yup.string()
    .min(3, 'Name must be at least 3 characters')
    .max(50, 'Name must not exceed 50 characters')
    .required('Name is required'),
  age: Yup.number()
    .min(1, 'Age must be at least 1')
    .max(120, 'Invalid age')
    .required('Age is required'),
  gender: Yup.string().required('Gender is required'),
  berth: Yup.string().nullable(),
});

/**
 * Contact Details Validation Schema
 */
export const contactValidationSchema = Yup.object({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  phone: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Invalid phone number')
    .required('Phone number is required'),
});

/**
 * Payment Validation Schema
 */
export const paymentValidationSchema = Yup.object({
  paymentMethod: Yup.string().required('Payment method is required'),
  cardNumber: Yup.string().when('paymentMethod', {
    is: 'card',
    then: (schema) => schema
      .matches(/^[0-9]{16}$/, 'Card number must be 16 digits')
      .required('Card number is required'),
  }),
  cardExpiry: Yup.string().when('paymentMethod', {
    is: 'card',
    then: (schema) => schema
      .matches(/^(0[1-9]|1[0-2])\/[0-9]{2}$/, 'Invalid expiry date (MM/YY)')
      .required('Expiry date is required'),
  }),
  cardCVV: Yup.string().when('paymentMethod', {
    is: 'card',
    then: (schema) => schema
      .matches(/^[0-9]{3,4}$/, 'CVV must be 3 or 4 digits')
      .required('CVV is required'),
  }),
  upiId: Yup.string().when('paymentMethod', {
    is: 'upi',
    then: (schema) => schema
      .matches(/^[\w.-]+@[\w.-]+$/, 'Invalid UPI ID')
      .required('UPI ID is required'),
  }),
});

/**
 * Validate PNR Number
 */
export const validatePNR = (pnr) => {
  const regex = /^[0-9]{10}$/;
  return regex.test(pnr);
};

/**
 * Validate Booking Reference
 */
export const validateBookingReference = (ref) => {
  const regex = /^[A-Z0-9]{6,15}$/;
  return regex.test(ref);
};

/**
 * Validate IFSC Code
 */
export const validateIFSC = (ifsc) => {
  const regex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
  return regex.test(ifsc);
};

/**
 * Validate GST Number
 */
export const validateGST = (gst) => {
  const regex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return regex.test(gst);
};

export default {
  loginValidationSchema,
  registerValidationSchema,
  profileValidationSchema,
  changePasswordValidationSchema,
  trainSearchValidationSchema,
  flightSearchValidationSchema,
  busSearchValidationSchema,
  metroSearchValidationSchema,
  hotelSearchValidationSchema,
  rechargeValidationSchema,
  billPaymentValidationSchema,
  passengerValidationSchema,
  contactValidationSchema,
  paymentValidationSchema,
  validatePNR,
  validateBookingReference,
  validateIFSC,
  validateGST,
};
