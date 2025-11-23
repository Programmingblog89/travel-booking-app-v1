import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  rechargeParams: {
    mobileNumber: '',
    operator: '',
    circle: '',
    amount: '',
    type: 'prepaid', // prepaid or postpaid
  },
  operators: [],
  circles: [],
  plans: [],
  selectedPlan: null,
  loading: false,
  error: null,
  rechargeHistory: [],
};

const rechargeSlice = createSlice({
  name: 'recharge',
  initialState,
  reducers: {
    setRechargeParams: (state, action) => {
      state.rechargeParams = { ...state.rechargeParams, ...action.payload };
    },
    fetchOperatorsStart: (state) => {
      state.loading = true;
    },
    fetchOperatorsSuccess: (state, action) => {
      state.loading = false;
      state.operators = action.payload;
    },
    fetchOperatorsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchPlansStart: (state) => {
      state.loading = true;
    },
    fetchPlansSuccess: (state, action) => {
      state.loading = false;
      state.plans = action.payload;
    },
    fetchPlansFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    selectPlan: (state, action) => {
      state.selectedPlan = action.payload;
      state.rechargeParams.amount = action.payload.amount;
    },
    processRechargeStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    processRechargeSuccess: (state, action) => {
      state.loading = false;
      state.rechargeHistory.push(action.payload);
      state.rechargeParams = initialState.rechargeParams;
      state.selectedPlan = null;
    },
    processRechargeFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setCircles: (state, action) => {
      state.circles = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setRechargeParams,
  fetchOperatorsStart,
  fetchOperatorsSuccess,
  fetchOperatorsFailure,
  fetchPlansStart,
  fetchPlansSuccess,
  fetchPlansFailure,
  selectPlan,
  processRechargeStart,
  processRechargeSuccess,
  processRechargeFailure,
  setCircles,
  clearError,
} = rechargeSlice.actions;

export default rechargeSlice.reducer;
