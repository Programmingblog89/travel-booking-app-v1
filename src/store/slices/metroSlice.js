import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchParams: {
    from: '',
    to: '',
    city: '',
  },
  fareDetails: null,
  qrCode: null,
  loading: false,
  error: null,
  bookingHistory: [],
  cities: [],
  stations: [],
};

const metroSlice = createSlice({
  name: 'metro',
  initialState,
  reducers: {
    setSearchParams: (state, action) => {
      state.searchParams = { ...state.searchParams, ...action.payload };
    },
    fetchFareStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchFareSuccess: (state, action) => {
      state.loading = false;
      state.fareDetails = action.payload;
      state.error = null;
    },
    fetchFareFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    bookMetroTicketStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    bookMetroTicketSuccess: (state, action) => {
      state.loading = false;
      state.bookingHistory.push(action.payload);
      state.qrCode = action.payload.qrCode;
    },
    bookMetroTicketFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setCities: (state, action) => {
      state.cities = action.payload;
    },
    setStations: (state, action) => {
      state.stations = action.payload;
    },
    clearQrCode: (state) => {
      state.qrCode = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setSearchParams,
  fetchFareStart,
  fetchFareSuccess,
  fetchFareFailure,
  bookMetroTicketStart,
  bookMetroTicketSuccess,
  bookMetroTicketFailure,
  setCities,
  setStations,
  clearQrCode,
  clearError,
} = metroSlice.actions;

export default metroSlice.reducer;
