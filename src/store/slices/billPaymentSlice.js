import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  billParams: {
    billType: '', // electricity, gas, water, broadband, dth, etc.
    serviceProvider: '',
    consumerNumber: '',
    amount: '',
  },
  billCategories: [
    { id: 'electricity', name: 'Electricity', icon: '⚡' },
    { id: 'gas', name: 'Gas', icon: '🔥' },
    { id: 'water', name: 'Water', icon: '💧' },
    { id: 'broadband', name: 'Broadband', icon: '🌐' },
    { id: 'dth', name: 'DTH', icon: '📺' },
    { id: 'landline', name: 'Landline', icon: '☎️' },
    { id: 'insurance', name: 'Insurance', icon: '🛡️' },
    { id: 'loan', name: 'Loan EMI', icon: '💳' },
  ],
  serviceProviders: {},
  billDetails: null,
  loading: false,
  error: null,
  paymentHistory: [],
};

const billPaymentSlice = createSlice({
  name: 'billPayment',
  initialState,
  reducers: {
    setBillParams: (state, action) => {
      state.billParams = { ...state.billParams, ...action.payload };
    },
    fetchBillDetailsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchBillDetailsSuccess: (state, action) => {
      state.loading = false;
      state.billDetails = action.payload;
      state.billParams.amount = action.payload.amount;
    },
    fetchBillDetailsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchProvidersStart: (state) => {
      state.loading = true;
    },
    fetchProvidersSuccess: (state, action) => {
      state.loading = false;
      state.serviceProviders[action.payload.category] = action.payload.providers;
    },
    fetchProvidersFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    payBillStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    payBillSuccess: (state, action) => {
      state.loading = false;
      state.paymentHistory.push(action.payload);
      state.billParams = initialState.billParams;
      state.billDetails = null;
    },
    payBillFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearBillDetails: (state) => {
      state.billDetails = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setBillParams,
  fetchBillDetailsStart,
  fetchBillDetailsSuccess,
  fetchBillDetailsFailure,
  fetchProvidersStart,
  fetchProvidersSuccess,
  fetchProvidersFailure,
  payBillStart,
  payBillSuccess,
  payBillFailure,
  clearBillDetails,
  clearError,
} = billPaymentSlice.actions;

export default billPaymentSlice.reducer;
