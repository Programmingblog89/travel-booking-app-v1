import api from './api';

const trainService = {
  /**
   * Search trains based on route and date
   * @param {Object} searchParams - Search parameters
   * @returns {Promise} Train search results
   */
  searchTrains: async (searchParams) => {
    try {
      const response = await api.get('/trains/search', { params: searchParams });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get train details by train number
   * @param {string} trainNumber - Train number
   * @returns {Promise} Train details
   */
  getTrainDetails: async (trainNumber) => {
    try {
      const response = await api.get(`/trains/${trainNumber}`);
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
      const response = await api.post('/trains/availability', availabilityParams);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Book train ticket
   * @param {Object} bookingData - Booking details
   * @returns {Promise} Booking confirmation
   */
  bookTicket: async (bookingData) => {
    try {
      const response = await api.post('/trains/book', bookingData);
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
      const response = await api.get('/trains/bookings');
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
      const response = await api.get(`/trains/bookings/${bookingId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Cancel train ticket
   * @param {string} bookingId - Booking ID
   * @returns {Promise} Cancellation confirmation
   */
  cancelTicket: async (bookingId) => {
    try {
      const response = await api.post(`/trains/cancel/${bookingId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Check PNR status
   * @param {string} pnr - PNR number
   * @returns {Promise} PNR status details
   */
  checkPNRStatus: async (pnr) => {
    try {
      const response = await api.get(`/trains/pnr-status/${pnr}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get train schedule
   * @param {string} trainNumber - Train number
   * @returns {Promise} Train schedule
   */
  getTrainSchedule: async (trainNumber) => {
    try {
      const response = await api.get(`/trains/${trainNumber}/schedule`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get fare details
   * @param {Object} fareParams - Fare parameters
   * @returns {Promise} Fare details
   */
  getFareDetails: async (fareParams) => {
    try {
      const response = await api.post('/trains/fare', fareParams);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get train between stations
   * @param {string} from - Source station code
   * @param {string} to - Destination station code
   * @returns {Promise} List of trains
   */
  getTrainsBetweenStations: async (from, to) => {
    try {
      const response = await api.get(`/trains/between/${from}/${to}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Search stations
   * @param {string} query - Search query
   * @returns {Promise} List of matching stations
   */
  searchStations: async (query) => {
    try {
      const response = await api.get('/trains/stations/search', { params: { query } });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get popular routes
   * @returns {Promise} List of popular routes
   */
  getPopularRoutes: async () => {
    try {
      const response = await api.get('/trains/popular-routes');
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
      const response = await api.get(`/trains/bookings/${bookingId}/download`, {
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
      const response = await api.post(`/trains/bookings/${bookingId}/email`, { email });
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
      const response = await api.get(`/trains/bookings/${bookingId}/refund-status`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default trainService;
