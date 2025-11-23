import api from './api';

const flightService = {
  /**
   * Search flights based on route and dates
   * @param {Object} searchParams - Search parameters
   * @returns {Promise} Flight search results
   */
  searchFlights: async (searchParams) => {
    try {
      const response = await api.get('/flights/search', { params: searchParams });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get flight details by flight number
   * @param {string} flightNumber - Flight number
   * @returns {Promise} Flight details
   */
  getFlightDetails: async (flightNumber) => {
    try {
      const response = await api.get(`/flights/${flightNumber}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Book flight ticket
   * @param {Object} bookingData - Booking details
   * @returns {Promise} Booking confirmation
   */
  bookTicket: async (bookingData) => {
    try {
      const response = await api.post('/flights/book', bookingData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get booking history
   * @returns {Promise} List of bookings
   */
  getBookings: async () => {
    try {
      const response = await api.get('/flights/bookings');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get booking details by ID
   * @param {string} bookingId - Booking ID
   * @returns {Promise} Booking details
   */
  getBookingDetails: async (bookingId) => {
    try {
      const response = await api.get(`/flights/bookings/${bookingId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Cancel flight ticket
   * @param {string} bookingId - Booking ID
   * @returns {Promise} Cancellation confirmation
   */
  cancelTicket: async (bookingId) => {
    try {
      const response = await api.post(`/flights/cancel/${bookingId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get popular destinations
   * @returns {Promise} List of popular destinations
   */
  getPopularDestinations: async () => {
    try {
      const response = await api.get('/flights/popular-destinations');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Search airports
   * @param {string} query - Search query
   * @returns {Promise} List of matching airports
   */
  searchAirports: async (query) => {
    try {
      const response = await api.get('/flights/airports/search', { params: { query } });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get airports by city
   * @param {string} city - City name
   * @returns {Promise} List of airports
   */
  getAirportsByCity: async (city) => {
    try {
      const response = await api.get(`/flights/airports/city/${city}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Check seat availability
   * @param {Object} availabilityParams - Availability parameters
   * @returns {Promise} Availability details
   */
  checkAvailability: async (availabilityParams) => {
    try {
      const response = await api.post('/flights/availability', availabilityParams);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get fare rules
   * @param {string} flightId - Flight ID
   * @param {string} classType - Class type
   * @returns {Promise} Fare rules
   */
  getFareRules: async (flightId, classType) => {
    try {
      const response = await api.get(`/flights/${flightId}/fare-rules/${classType}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get baggage information
   * @param {string} flightId - Flight ID
   * @param {string} classType - Class type
   * @returns {Promise} Baggage information
   */
  getBaggageInfo: async (flightId, classType) => {
    try {
      const response = await api.get(`/flights/${flightId}/baggage/${classType}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get cancellation charges
   * @param {string} bookingId - Booking ID
   * @returns {Promise} Cancellation charges
   */
  getCancellationCharges: async (bookingId) => {
    try {
      const response = await api.get(`/flights/bookings/${bookingId}/cancellation-charges`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Reschedule flight
   * @param {string} bookingId - Booking ID
   * @param {Object} rescheduleData - New flight details
   * @returns {Promise} Reschedule confirmation
   */
  rescheduleFlight: async (bookingId, rescheduleData) => {
    try {
      const response = await api.post(`/flights/reschedule/${bookingId}`, rescheduleData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Add extra baggage
   * @param {string} bookingId - Booking ID
   * @param {Object} baggageData - Baggage details
   * @returns {Promise} Updated booking
   */
  addExtraBaggage: async (bookingId, baggageData) => {
    try {
      const response = await api.post(`/flights/bookings/${bookingId}/extra-baggage`, baggageData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Select seat
   * @param {string} bookingId - Booking ID
   * @param {Object} seatData - Seat selection data
   * @returns {Promise} Updated booking
   */
  selectSeat: async (bookingId, seatData) => {
    try {
      const response = await api.post(`/flights/bookings/${bookingId}/select-seat`, seatData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Add meal preference
   * @param {string} bookingId - Booking ID
   * @param {Object} mealData - Meal preference data
   * @returns {Promise} Updated booking
   */
  addMealPreference: async (bookingId, mealData) => {
    try {
      const response = await api.post(`/flights/bookings/${bookingId}/meal`, mealData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Download ticket
   * @param {string} bookingId - Booking ID
   * @returns {Promise} Ticket PDF blob
   */
  downloadTicket: async (bookingId) => {
    try {
      const response = await api.get(`/flights/bookings/${bookingId}/download`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Send ticket via email
   * @param {string} bookingId - Booking ID
   * @param {string} email - Email address
   * @returns {Promise} Success confirmation
   */
  emailTicket: async (bookingId, email) => {
    try {
      const response = await api.post(`/flights/bookings/${bookingId}/email`, { email });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Check web check-in availability
   * @param {string} bookingId - Booking ID
   * @returns {Promise} Check-in availability
   */
  checkWebCheckIn: async (bookingId) => {
    try {
      const response = await api.get(`/flights/bookings/${bookingId}/web-checkin-status`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get refund status
   * @param {string} bookingId - Booking ID
   * @returns {Promise} Refund status
   */
  getRefundStatus: async (bookingId) => {
    try {
      const response = await api.get(`/flights/bookings/${bookingId}/refund-status`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default flightService;
