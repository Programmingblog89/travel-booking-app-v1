import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { 
  FaPlane, 
  FaSearch,
  FaMapMarkerAlt,
  FaSuitcase,
  FaShieldAlt
} from 'react-icons/fa';
import { 
  setSearchParams,
  searchFlightsStart,
  searchFlightsSuccess,
  searchFlightsFailure,
  selectFlight,
  selectReturnFlight,
  clearSearchResults
} from '@store/slices/flightSlice';
import FlightSearchForm from './components/FlightSearchForm';
import FlightResultsList from './components/FlightResultsList';
import FlightBookingForm from './components/FlightBookingForm';
import './FlightBooking.css';

// Dummy flight data for demonstration
const DUMMY_FLIGHTS = [
  {
    id: 1,
    flightNumber: 'AI-101',
    airline: 'Air India',
    airlineCode: 'AI',
    logo: '🔴',
    aircraft: 'Boeing 787',
    from: { city: 'Delhi', airport: 'Indira Gandhi International', code: 'DEL', time: '06:00' },
    to: { city: 'Mumbai', airport: 'Chhatrapati Shivaji', code: 'BOM', time: '08:30' },
    duration: '2h 30m',
    stops: 0,
    classes: {
      economy: { available: 45, fare: 4500, baggage: '15kg', cancellation: 'Refundable' },
      business: { available: 8, fare: 12000, baggage: '30kg', cancellation: 'Refundable' }
    }
  },
  {
    id: 2,
    flightNumber: '6E-234',
    airline: 'IndiGo',
    airlineCode: '6E',
    logo: '🔵',
    aircraft: 'Airbus A320',
    from: { city: 'Delhi', airport: 'Indira Gandhi International', code: 'DEL', time: '09:15' },
    to: { city: 'Mumbai', airport: 'Chhatrapati Shivaji', code: 'BOM', time: '11:45' },
    duration: '2h 30m',
    stops: 0,
    classes: {
      economy: { available: 78, fare: 3800, baggage: '15kg', cancellation: 'Non-refundable' }
    }
  },
  {
    id: 3,
    flightNumber: 'SG-456',
    airline: 'SpiceJet',
    airlineCode: 'SG',
    logo: '🔴',
    aircraft: 'Boeing 737',
    from: { city: 'Delhi', airport: 'Indira Gandhi International', code: 'DEL', time: '12:00' },
    to: { city: 'Mumbai', airport: 'Chhatrapati Shivaji', code: 'BOM', time: '14:35' },
    duration: '2h 35m',
    stops: 0,
    classes: {
      economy: { available: 52, fare: 3500, baggage: '15kg', cancellation: 'Partially refundable' }
    }
  },
  {
    id: 4,
    flightNumber: 'UK-789',
    airline: 'Vistara',
    airlineCode: 'UK',
    logo: '🟣',
    aircraft: 'Airbus A320neo',
    from: { city: 'Delhi', airport: 'Indira Gandhi International', code: 'DEL', time: '15:30' },
    to: { city: 'Mumbai', airport: 'Chhatrapati Shivaji', code: 'BOM', time: '18:00' },
    duration: '2h 30m',
    stops: 0,
    classes: {
      economy: { available: 35, fare: 5200, baggage: '15kg', cancellation: 'Refundable' },
      premium_economy: { available: 12, fare: 8500, baggage: '20kg', cancellation: 'Refundable' },
      business: { available: 6, fare: 15000, baggage: '30kg', cancellation: 'Refundable' }
    }
  },
  {
    id: 5,
    flightNumber: 'AI-567',
    airline: 'Air India',
    airlineCode: 'AI',
    logo: '🔴',
    aircraft: 'Airbus A321',
    from: { city: 'Delhi', airport: 'Indira Gandhi International', code: 'DEL', time: '18:45' },
    to: { city: 'Mumbai', airport: 'Chhatrapati Shivaji', code: 'BOM', time: '21:15' },
    duration: '2h 30m',
    stops: 0,
    classes: {
      economy: { available: 62, fare: 4200, baggage: '15kg', cancellation: 'Refundable' },
      business: { available: 10, fare: 11500, baggage: '30kg', cancellation: 'Refundable' }
    }
  },
  {
    id: 6,
    flightNumber: '6E-890',
    airline: 'IndiGo',
    airlineCode: '6E',
    logo: '🔵',
    aircraft: 'Airbus A320',
    from: { city: 'Delhi', airport: 'Indira Gandhi International', code: 'DEL', time: '14:00' },
    to: { city: 'Bangalore', airport: 'Kempegowda International', code: 'BLR', time: '17:00' },
    duration: '3h 00m',
    stops: 0,
    classes: {
      economy: { available: 88, fare: 4500, baggage: '15kg', cancellation: 'Non-refundable' }
    }
  }
];

const FlightBooking = () => {
  const dispatch = useDispatch();
  const { searchParams, searchResults, selectedFlight, selectedReturnFlight, loading } = useSelector(
    (state) => state.flight
  );
  const [showResults, setShowResults] = useState(false);
  const [showReturnFlights, setShowReturnFlights] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    return () => {
      dispatch(clearSearchResults());
    };
  }, [dispatch]);

  const handleSearch = async (searchData) => {
    dispatch(searchFlightsStart());
    setShowBookingForm(false);
    setShowReturnFlights(false);

    try {
      // TODO: Replace with actual API call
      // const response = await flightService.searchFlights(searchData);
      
      // Simulating API call
      setTimeout(() => {
        // Filter flights based on search
        const filteredFlights = DUMMY_FLIGHTS.filter(flight => {
          const matchesRoute = flight.from.city.toLowerCase().includes(searchData.from.toLowerCase()) &&
                               flight.to.city.toLowerCase().includes(searchData.to.toLowerCase());
          
          if (searchData.class !== 'all') {
            return matchesRoute && flight.classes[searchData.class];
          }
          return matchesRoute;
        });

        dispatch(searchFlightsSuccess(filteredFlights));
        setShowResults(true);
        
        if (filteredFlights.length === 0) {
          toast.info('No flights found for the selected route');
        } else {
          toast.success(`Found ${filteredFlights.length} flights`);
        }
      }, 1000);
    } catch (err) {
      dispatch(searchFlightsFailure(err.message || 'Failed to search flights'));
      toast.error('Failed to search flights. Please try again.');
    }
  };

  const handleSelectFlight = (flight, selectedClass) => {
    if (searchParams.tripType === 'roundTrip' && !selectedFlight) {
      // Select outbound flight
      dispatch(selectFlight({ ...flight, selectedClass }));
      setShowReturnFlights(true);
      toast.info('Now select your return flight');
      // Scroll to results
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else if (searchParams.tripType === 'roundTrip' && selectedFlight && !selectedReturnFlight) {
      // Select return flight
      dispatch(selectReturnFlight({ ...flight, selectedClass }));
      setShowBookingForm(true);
      setShowReturnFlights(false);
      setTimeout(() => {
        document.getElementById('booking-form')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    } else {
      // One-way flight
      dispatch(selectFlight({ ...flight, selectedClass }));
      setShowBookingForm(true);
      setTimeout(() => {
        document.getElementById('booking-form')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }
  };

  const handleBookingComplete = () => {
    setShowBookingForm(false);
    setShowResults(false);
    setShowReturnFlights(false);
    dispatch(clearSearchResults());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToResults = () => {
    setShowBookingForm(false);
    if (searchParams.tripType === 'roundTrip') {
      dispatch(selectReturnFlight(null));
      setShowReturnFlights(true);
    } else {
      dispatch(selectFlight(null));
    }
  };

  return (
    <div className="flight-booking-page">
      {/* Hero Section */}
      <section className="flight-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-icon">
              <FaPlane />
            </div>
            <h1 className="hero-title">Book Flight Tickets</h1>
            <p className="hero-subtitle">
              Domestic and International flights at best prices
            </p>
          </div>
        </div>
      </section>

      {/* Search Form Section */}
      <section className="search-section">
        <div className="container">
          <div className="search-container">
            <FlightSearchForm 
              onSearch={handleSearch} 
              loading={loading}
              initialValues={searchParams}
            />
          </div>
        </div>
      </section>

      {/* Results Section */}
      {showResults && searchResults.length > 0 && !showBookingForm && (
        <section className="results-section">
          <div className="container">
            <div className="results-header">
              <h2 className="results-title">
                {showReturnFlights ? 'Select Return Flight' : 'Available Flights'} ({searchResults.length})
              </h2>
              <p className="results-subtitle">
                {showReturnFlights ? (
                  <>
                    Return from <strong>{searchParams.to}</strong> to{' '}
                    <strong>{searchParams.from}</strong>
                  </>
                ) : (
                  <>
                    Flights from <strong>{searchParams.from}</strong> to{' '}
                    <strong>{searchParams.to}</strong> on{' '}
                    <strong>{new Date(searchParams.departDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}</strong>
                  </>
                )}
              </p>
              {selectedFlight && !showReturnFlights && (
                <div className="selected-flight-banner">
                  ✓ Outbound flight selected: {selectedFlight.airline} {selectedFlight.flightNumber}
                </div>
              )}
            </div>
            <FlightResultsList 
              flights={searchResults}
              onSelectFlight={handleSelectFlight}
              tripType={searchParams.tripType}
            />
          </div>
        </section>
      )}

      {/* Booking Form Section */}
      {showBookingForm && selectedFlight && (
        <section className="booking-section" id="booking-form">
          <div className="container">
            <FlightBookingForm 
              outboundFlight={selectedFlight}
              returnFlight={selectedReturnFlight}
              tripType={searchParams.tripType}
              onComplete={handleBookingComplete}
              onBack={handleBackToResults}
            />
          </div>
        </section>
      )}

      {/* Features Section */}
      {!showResults && !showBookingForm && (
        <section className="features-section">
          <div className="container">
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaShieldAlt />
                </div>
                <h3 className="feature-title">Secure Booking</h3>
                <p className="feature-description">
                  100% secure payment with instant confirmation
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <FaSuitcase />
                </div>
                <h3 className="feature-title">Easy Cancellation</h3>
                <p className="feature-description">
                  Cancel or reschedule flights with ease
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <FaMapMarkerAlt />
                </div>
                <h3 className="feature-title">All Airlines</h3>
                <p className="feature-description">
                  Compare and book from all major airlines
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Popular Destinations */}
      {!showResults && !showBookingForm && (
        <section className="destinations-section">
          <div className="container">
            <h2 className="section-title">Popular Destinations</h2>
            <div className="destinations-grid">
              {[
                { city: 'Mumbai', country: 'India', image: '🏙️', popular: 'Business Hub' },
                { city: 'Bangalore', country: 'India', image: '🌆', popular: 'IT Capital' },
                { city: 'Dubai', country: 'UAE', image: '🏜️', popular: 'Shopping Paradise' },
                { city: 'Singapore', country: 'Singapore', image: '🌃', popular: 'Garden City' },
                { city: 'Bangkok', country: 'Thailand', image: '🏯', popular: 'Cultural Hub' },
                { city: 'Goa', country: 'India', image: '🏖️', popular: 'Beach Paradise' }
              ].map((dest, index) => (
                <div key={index} className="destination-card">
                  <div className="destination-image">{dest.image}</div>
                  <h3 className="destination-city">{dest.city}</h3>
                  <p className="destination-country">{dest.country}</p>
                  <span className="destination-tag">{dest.popular}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default FlightBooking;
