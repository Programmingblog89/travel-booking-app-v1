import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchParams: {
    from: '',
    to: '',
    date: new Date().toISOString().split('T')[0],
    class: 'all',
    quota: 'general',
  },
  searchResults: [],
  selectedTrain: null,
  availableSeats: {},
  loading: false,
  error: null,
  bookingHistory: [],
};

const trainSlice = createSlice({
  name: 'train',
  initialState,
  reducers: {
    setSearchParams: (state, action) => {
      state.searchParams = { ...state.searchParams, ...action.payload };
    },
    searchTrainsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    searchTrainsSuccess: (state, action) => {
      state.loading = false;
      state.searchResults = action.payload;
      state.error = null;
    },
    searchTrainsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    selectTrain: (state, action) => {
      state.selectedTrain = action.payload;
    },
    fetchSeatAvailabilityStart: (state) => {
      state.loading = true;
    },
    fetchSeatAvailabilitySuccess: (state, action) => {
      state.loading = false;
      state.availableSeats = action.payload;
    },
    fetchSeatAvailabilityFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    bookTrainTicketStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    bookTrainTicketSuccess: (state, action) => {
      state.loading = false;
      state.bookingHistory.push(action.payload);
      state.selectedTrain = null;
    },
    bookTrainTicketFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.selectedTrain = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setSearchParams,
  searchTrainsStart,
  searchTrainsSuccess,
  searchTrainsFailure,
  selectTrain,
  fetchSeatAvailabilityStart,
  fetchSeatAvailabilitySuccess,
  fetchSeatAvailabilityFailure,
  bookTrainTicketStart,
  bookTrainTicketSuccess,
  bookTrainTicketFailure,
  clearSearchResults,
  clearError,
} = trainSlice.actions;

export default trainSlice.reducer;
