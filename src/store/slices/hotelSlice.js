import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchParams: {
    city: '',
    checkIn: new Date().toISOString().split('T')[0],
    checkOut: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    rooms: 1,
    guests: 1,
  },
  searchResults: [],
  selectedHotel: null,
  hotelDetails: null,
  loading: false,
  error: null,
  bookingHistory: [],
  popularCities: [],
};

const hotelSlice = createSlice({
  name: 'hotel',
  initialState,
  reducers: {
    setSearchParams: (state, action) => {
      state.searchParams = { ...state.searchParams, ...action.payload };
    },
    searchHotelsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    searchHotelsSuccess: (state, action) => {
      state.loading = false;
      state.searchResults = action.payload;
      state.error = null;
    },
    searchHotelsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    selectHotel: (state, action) => {
      state.selectedHotel = action.payload;
    },
    fetchHotelDetailsStart: (state) => {
      state.loading = true;
    },
    fetchHotelDetailsSuccess: (state, action) => {
      state.loading = false;
      state.hotelDetails = action.payload;
    },
    fetchHotelDetailsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    bookHotelStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    bookHotelSuccess: (state, action) => {
      state.loading = false;
      state.bookingHistory.push(action.payload);
      state.selectedHotel = null;
      state.hotelDetails = null;
    },
    bookHotelFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setPopularCities: (state, action) => {
      state.popularCities = action.payload;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.selectedHotel = null;
      state.hotelDetails = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setSearchParams,
  searchHotelsStart,
  searchHotelsSuccess,
  searchHotelsFailure,
  selectHotel,
  fetchHotelDetailsStart,
  fetchHotelDetailsSuccess,
  fetchHotelDetailsFailure,
  bookHotelStart,
  bookHotelSuccess,
  bookHotelFailure,
  setPopularCities,
  clearSearchResults,
  clearError,
} = hotelSlice.actions;

export default hotelSlice.reducer;
