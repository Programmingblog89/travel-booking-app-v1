import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allBookings: [],
  upcomingBookings: [],
  completedBookings: [],
  cancelledBookings: [],
  selectedBooking: null,
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    fetchBookingsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchBookingsSuccess: (state, action) => {
      state.loading = false;
      state.allBookings = action.payload;
      
      // Categorize bookings
      const now = new Date();
      state.upcomingBookings = action.payload.filter(
        booking => new Date(booking.date) >= now && booking.status !== 'cancelled'
      );
      state.completedBookings = action.payload.filter(
        booking => new Date(booking.date) < now && booking.status !== 'cancelled'
      );
      state.cancelledBookings = action.payload.filter(
        booking => booking.status === 'cancelled'
      );
    },
    fetchBookingsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    selectBooking: (state, action) => {
      state.selectedBooking = action.payload;
    },
    cancelBookingStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    cancelBookingSuccess: (state, action) => {
      state.loading = false;
      const bookingId = action.payload;
      
      // Update booking status
      const booking = state.allBookings.find(b => b.id === bookingId);
      if (booking) {
        booking.status = 'cancelled';
      }
      
      // Recategorize
      const now = new Date();
      state.upcomingBookings = state.allBookings.filter(
        booking => new Date(booking.date) >= now && booking.status !== 'cancelled'
      );
      state.cancelledBookings = state.allBookings.filter(
        booking => booking.status === 'cancelled'
      );
    },
    cancelBookingFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    addBooking: (state, action) => {
      state.allBookings.unshift(action.payload);
      
      // Recategorize
      const now = new Date();
      if (new Date(action.payload.date) >= now) {
        state.upcomingBookings.unshift(action.payload);
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchBookingsStart,
  fetchBookingsSuccess,
  fetchBookingsFailure,
  selectBooking,
  cancelBookingStart,
  cancelBookingSuccess,
  cancelBookingFailure,
  addBooking,
  clearError,
} = bookingSlice.actions;

export default bookingSlice.reducer;
