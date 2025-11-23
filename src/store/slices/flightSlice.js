import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchParams: {
    from: '',
    to: '',
    departDate: new Date().toISOString().split('T')[0],
    returnDate: null,
    tripType: 'oneWay',
    passengers: {
      adults: 1,
      children: 0,
      infants: 0,
    },
    class: 'economy',
  },
  searchResults: [],
  selectedFlight: null,
  selectedReturnFlight: null,
  loading: false,
  error: null,
  bookingHistory: [],
  popularDestinations: [],
};

const flightSlice = createSlice({
  name: 'flight',
  initialState,
  reducers: {
    setSearchParams: (state, action) => {
      state.searchParams = { ...state.searchParams, ...action.payload };
    },
    searchFlightsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    searchFlightsSuccess: (state, action) => {
      state.loading = false;
      state.searchResults = action.payload;
      state.error = null;
    },
    searchFlightsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    selectFlight: (state, action) => {
      state.selectedFlight = action.payload;
    },
    selectReturnFlight: (state, action) => {
      state.selectedReturnFlight = action.payload;
    },
    bookFlightTicketStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    bookFlightTicketSuccess: (state, action) => {
      state.loading = false;
      state.bookingHistory.push(action.payload);
      state.selectedFlight = null;
      state.selectedReturnFlight = null;
    },
    bookFlightTicketFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setPopularDestinations: (state, action) => {
      state.popularDestinations = action.payload;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.selectedFlight = null;
      state.selectedReturnFlight = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setSearchParams,
  searchFlightsStart,
  searchFlightsSuccess,
  searchFlightsFailure,
  selectFlight,
  selectReturnFlight,
  bookFlightTicketStart,
  bookFlightTicketSuccess,
  bookFlightTicketFailure,
  setPopularDestinations,
  clearSearchResults,
  clearError,
} = flightSlice.actions;

export default flightSlice.reducer;
