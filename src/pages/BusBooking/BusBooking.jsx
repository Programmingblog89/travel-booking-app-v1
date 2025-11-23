import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { 
  FaBus, 
  FaSearch,
  FaWifi,
  FaSnowflake,
  FaChargingStation
} from 'react-icons/fa';
import { 
  setSearchParams,
  searchBusesStart,
  searchBusesSuccess,
  searchBusesFailure,
  selectBus,
  clearSearchResults,
  clearSeatSelection
} from '@store/slices/busSlice';
import BusSearchForm from './components/BusSearchForm';
import BusResultsList from './components/BusResultsList';
import SeatSelection from './components/SeatSelection';
import BusBookingForm from './components/BusBookingForm';
import './BusBooking.css';

// Dummy bus data for demonstration
const DUMMY_BUSES = [
  {
    id: 1,
    busNumber: 'KA-01-AB-1234',
    operatorName: 'VRL Travels',
    busType: 'AC Sleeper',
    rating: 4.5,
    totalReviews: 1250,
    from: { city: 'Bangalore', stop: 'Kempegowda Bus Station', time: '21:00' },
    to: { city: 'Mumbai', stop: 'Dadar', time: '14:30' },
    duration: '17h 30m',
    distance: '980 km',
    fare: 1200,
    availableSeats: 28,
    totalSeats: 40,
    amenities: ['wifi', 'ac', 'charging', 'blanket', 'water'],
    cancellationPolicy: 'Full refund up to 24 hours before departure',
    boardingPoints: [
      { location: 'Kempegowda Bus Station', time: '21:00' },
      { location: 'Electronic City', time: '21:45' },
      { location: 'Hosur', time: '22:30' }
    ],
    droppingPoints: [
      { location: 'Dadar', time: '14:30' },
      { location: 'Borivali', time: '15:15' }
    ],
    seatLayout: {
      lower: [
        [1, 2, 0, 3, 4],
        [5, 6, 0, 7, 8],
        [9, 10, 0, 11, 12],
        [13, 14, 0, 15, 16],
        [17, 18, 0, 19, 20]
      ],
      upper: [
        [21, 22, 0, 23, 24],
        [25, 26, 0, 27, 28],
        [29, 30, 0, 31, 32],
        [33, 34, 0, 35, 36],
        [37, 38, 0, 39, 40]
      ]
    },
    bookedSeats: [2, 5, 8, 15, 21, 23, 28, 31, 35, 38, 40]
  },
  {
    id: 2,
    busNumber: 'KA-02-CD-5678',
    operatorName: 'SRS Travels',
    busType: 'AC Seater',
    rating: 4.3,
    totalReviews: 890,
    from: { city: 'Bangalore', stop: 'Majestic', time: '22:30' },
    to: { city: 'Mumbai', stop: 'Swargate', time: '16:00' },
    duration: '17h 30m',
    distance: '980 km',
    fare: 950,
    availableSeats: 35,
    totalSeats: 45,
    amenities: ['ac', 'charging', 'water'],
    cancellationPolicy: 'Partial refund up to 6 hours before departure',
    boardingPoints: [
      { location: 'Majestic', time: '22:30' },
      { location: 'Silk Board', time: '23:15' }
    ],
    droppingPoints: [
      { location: 'Swargate', time: '16:00' }
    ],
    seatLayout: {
      lower: [
        [1, 2, 0, 3, 4, 5],
        [6, 7, 0, 8, 9, 10],
        [11, 12, 0, 13, 14, 15],
        [16, 17, 0, 18, 19, 20],
        [21, 22, 0, 23, 24, 25]
      ],
      upper: [
        [26, 27, 0, 28, 29, 30],
        [31, 32, 0, 33, 34, 35],
        [36, 37, 0, 38, 39, 40],
        [41, 42, 0, 43, 44, 45]
      ]
    },
    bookedSeats: [3, 7, 12, 18, 27, 32, 38, 42, 44]
  },
  {
    id: 3,
    busNumber: 'MH-12-EF-9012',
    operatorName: 'Neeta Travels',
    busType: 'Non-AC Sleeper',
    rating: 4.0,
    totalReviews: 650,
    from: { city: 'Bangalore', stop: 'Shivajinagar', time: '20:00' },
    to: { city: 'Mumbai', stop: 'Pune', time: '13:00' },
    duration: '17h 00m',
    distance: '980 km',
    fare: 800,
    availableSeats: 32,
    totalSeats: 36,
    amenities: ['charging', 'water', 'blanket'],
    cancellationPolicy: 'No refund after booking',
    boardingPoints: [
      { location: 'Shivajinagar', time: '20:00' },
      { location: 'Yeshwanthpur', time: '20:45' }
    ],
    droppingPoints: [
      { location: 'Pune', time: '13:00' }
    ],
    seatLayout: {
      lower: [
        [1, 2, 0, 3, 4],
        [5, 6, 0, 7, 8],
        [9, 10, 0, 11, 12],
        [13, 14, 0, 15, 16],
        [17, 18, 0, 19, 20]
      ],
      upper: [
        [21, 22, 0, 23, 24],
        [25, 26, 0, 27, 28],
        [29, 30, 0, 31, 32],
        [33, 34, 0, 35, 36]
      ]
    },
    bookedSeats: [4, 9, 14, 22]
  },
  {
    id: 4,
    busNumber: 'KA-05-GH-3456',
    operatorName: 'Orange Travels',
    busType: 'Volvo AC Multi-Axle',
    rating: 4.7,
    totalReviews: 2100,
    from: { city: 'Bangalore', stop: 'Kempegowda Bus Station', time: '23:00' },
    to: { city: 'Mumbai', stop: 'Dadar', time: '17:00' },
    duration: '18h 00m',
    distance: '980 km',
    fare: 1500,
    availableSeats: 20,
    totalSeats: 40,
    amenities: ['wifi', 'ac', 'charging', 'blanket', 'water', 'entertainment'],
    cancellationPolicy: 'Full refund up to 48 hours before departure',
    boardingPoints: [
      { location: 'Kempegowda Bus Station', time: '23:00' },
      { location: 'Whitefield', time: '23:45' }
    ],
    droppingPoints: [
      { location: 'Dadar', time: '17:00' },
      { location: 'Thane', time: '17:45' }
    ],
    seatLayout: {
      lower: [
        [1, 2, 0, 3, 4],
        [5, 6, 0, 7, 8],
        [9, 10, 0, 11, 12],
        [13, 14, 0, 15, 16],
        [17, 18, 0, 19, 20]
      ],
      upper: [
        [21, 22, 0, 23, 24],
        [25, 26, 0, 27, 28],
        [29, 30, 0, 31, 32],
        [33, 34, 0, 35, 36],
        [37, 38, 0, 39, 40]
      ]
    },
    bookedSeats: [1, 3, 6, 10, 13, 17, 21, 24, 28, 30, 33, 36, 39, 22, 26, 31, 35, 37, 38, 40]
  }
];

const BusBooking = () => {
  const dispatch = useDispatch();
  const { searchParams, searchResults, selectedBus, selectedSeats, loading } = useSelector(
    (state) => state.bus
  );
  const [showResults, setShowResults] = useState(false);
  const [showSeatSelection, setShowSeatSelection] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    return () => {
      dispatch(clearSearchResults());
      dispatch(clearSeatSelection());
    };
  }, [dispatch]);

  const handleSearch = async (searchData) => {
    dispatch(searchBusesStart());
    setShowBookingForm(false);
    setShowSeatSelection(false);

    try {
      // TODO: Replace with actual API call
      // const response = await busService.searchBuses(searchData);
      
      // Simulating API call
      setTimeout(() => {
        // Filter buses based on search
        const filteredBuses = DUMMY_BUSES.filter(bus => {
          return bus.from.city.toLowerCase().includes(searchData.from.toLowerCase()) &&
                 bus.to.city.toLowerCase().includes(searchData.to.toLowerCase());
        });

        dispatch(searchBusesSuccess(filteredBuses));
        setShowResults(true);
        
        if (filteredBuses.length === 0) {
          toast.info('No buses found for the selected route');
        } else {
          toast.success(`Found ${filteredBuses.length} buses`);
        }
      }, 1000);
    } catch (err) {
      dispatch(searchBusesFailure(err.message || 'Failed to search buses'));
      toast.error('Failed to search buses. Please try again.');
    }
  };

  const handleSelectBus = (bus) => {
    dispatch(selectBus(bus));
    setShowSeatSelection(true);
    setTimeout(() => {
      document.getElementById('seat-selection')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const handleProceedToBooking = () => {
    if (selectedSeats.length === 0) {
      toast.warning('Please select at least one seat');
      return;
    }
    setShowSeatSelection(false);
    setShowBookingForm(true);
    setTimeout(() => {
      document.getElementById('booking-form')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const handleBookingComplete = () => {
    setShowBookingForm(false);
    setShowResults(false);
    setShowSeatSelection(false);
    dispatch(clearSearchResults());
    dispatch(clearSeatSelection());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToSeats = () => {
    setShowBookingForm(false);
  };

  const handleBackToResults = () => {
    setShowSeatSelection(false);
    dispatch(selectBus(null));
    dispatch(clearSeatSelection());
  };

  return (
    <div className="bus-booking-page">
      {/* Hero Section */}
      <section className="bus-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-icon">
              <FaBus />
            </div>
            <h1 className="hero-title">Book Bus Tickets</h1>
            <p className="hero-subtitle">
              Travel comfortably across India with top-rated bus operators
            </p>
          </div>
        </div>
      </section>

      {/* Search Form Section */}
      <section className="search-section">
        <div className="container">
          <div className="search-container">
            <BusSearchForm 
              onSearch={handleSearch} 
              loading={loading}
              initialValues={searchParams}
            />
          </div>
        </div>
      </section>

      {/* Results Section */}
      {showResults && searchResults.length > 0 && !showSeatSelection && !showBookingForm && (
        <section className="results-section">
          <div className="container">
            <div className="results-header">
              <h2 className="results-title">
                Available Buses ({searchResults.length})
              </h2>
              <p className="results-subtitle">
                Buses from <strong>{searchParams.from}</strong> to{' '}
                <strong>{searchParams.to}</strong> on{' '}
                <strong>{new Date(searchParams.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}</strong>
              </p>
            </div>
            <BusResultsList 
              buses={searchResults}
              onSelectBus={handleSelectBus}
            />
          </div>
        </section>
      )}

      {/* Seat Selection Section */}
      {showSeatSelection && selectedBus && !showBookingForm && (
        <section className="seat-selection-section" id="seat-selection">
          <div className="container">
            <SeatSelection 
              bus={selectedBus}
              onProceed={handleProceedToBooking}
              onBack={handleBackToResults}
            />
          </div>
        </section>
      )}

      {/* Booking Form Section */}
      {showBookingForm && selectedBus && selectedSeats.length > 0 && (
        <section className="booking-section" id="booking-form">
          <div className="container">
            <BusBookingForm 
              bus={selectedBus}
              selectedSeats={selectedSeats}
              onComplete={handleBookingComplete}
              onBack={handleBackToSeats}
            />
          </div>
        </section>
      )}

      {/* Features Section */}
      {!showResults && !showSeatSelection && !showBookingForm && (
        <section className="features-section">
          <div className="container">
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaBus />
                </div>
                <h3 className="feature-title">Wide Network</h3>
                <p className="feature-description">
                  Connect to 1000+ destinations across India
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <FaWifi />
                </div>
                <h3 className="feature-title">Modern Amenities</h3>
                <p className="feature-description">
                  WiFi, charging points, and entertainment
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <FaSnowflake />
                </div>
                <h3 className="feature-title">Comfortable Travel</h3>
                <p className="feature-description">
                  AC buses with reclining seats and blankets
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Popular Routes */}
      {!showResults && !showSeatSelection && !showBookingForm && (
        <section className="routes-section">
          <div className="container">
            <h2 className="section-title">Popular Routes</h2>
            <div className="routes-grid">
              {[
                { from: 'Bangalore', to: 'Mumbai', buses: '50+ buses', duration: '17-18 hrs' },
                { from: 'Delhi', to: 'Jaipur', buses: '80+ buses', duration: '5-6 hrs' },
                { from: 'Hyderabad', to: 'Bangalore', buses: '60+ buses', duration: '9-10 hrs' },
                { from: 'Mumbai', to: 'Goa', buses: '40+ buses', duration: '11-12 hrs' },
                { from: 'Chennai', to: 'Bangalore', buses: '70+ buses', duration: '6-7 hrs' },
                { from: 'Pune', to: 'Mumbai', buses: '90+ buses', duration: '3-4 hrs' }
              ].map((route, index) => (
                <div key={index} className="route-card">
                  <div className="route-cities">
                    <span className="route-from">{route.from}</span>
                    <span className="route-arrow">→</span>
                    <span className="route-to">{route.to}</span>
                  </div>
                  <div className="route-info">
                    <span className="route-buses">{route.buses}</span>
                    <span className="route-duration">{route.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default BusBooking;
