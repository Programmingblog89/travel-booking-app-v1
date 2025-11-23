import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchParams: {
    from: '',
    to: '',
    date: new Date().toISOString().split('T')[0],
  },
  searchResults: [],
  selectedBus: null,
  selectedSeats: [],
  loading: false,
  error: null,
  bookingHistory: [],
};

const busSlice = createSlice({
  name: 'bus',
  initialState,
  reducers: {
    setSearchParams: (state, action) => {
      state.searchParams = { ...state.searchParams, ...action.payload };
    },
    searchBusesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    searchBusesSuccess: (state, action) => {
      state.loading = false;
      state.searchResults = action.payload;
      state.error = null;
    },
    searchBusesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    selectBus: (state, action) => {
      state.selectedBus = action.payload;
      state.selectedSeats = [];
    },
    toggleSeatSelection: (state, action) => {
      const seatNumber = action.payload;
      const index = state.selectedSeats.indexOf(seatNumber);
      if (index > -1) {
        state.selectedSeats.splice(index, 1);
      } else {
        state.selectedSeats.push(seatNumber);
      }
    },
    clearSeatSelection: (state) => {
      state.selectedSeats = [];
    },
    bookBusTicketStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    bookBusTicketSuccess: (state, action) => {
      state.loading = false;
      state.bookingHistory.push(action.payload);
      state.selectedBus = null;
      state.selectedSeats = [];
    },
    bookBusTicketFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.selectedBus = null;
      state.selectedSeats = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setSearchParams,
  searchBusesStart,
  searchBusesSuccess,
  searchBusesFailure,
  selectBus,
  toggleSeatSelection,
  clearSeatSelection,
  bookBusTicketStart,
  bookBusTicketSuccess,
  bookBusTicketFailure,
  clearSearchResults,
  clearError,
} = busSlice.actions;

export default busSlice.reducer;
