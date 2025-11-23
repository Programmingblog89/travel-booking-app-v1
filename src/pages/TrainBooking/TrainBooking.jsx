import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { 
  FaTrain, 
  FaSearch, 
  FaExchangeAlt,
  FaCalendarAlt,
  FaUsers,
  FaClock,
  FaRupeeSign
} from 'react-icons/fa';
import { 
  setSearchParams,
  searchTrainsStart,
  searchTrainsSuccess,
  searchTrainsFailure,
  selectTrain,
  clearSearchResults
} from '@store/slices/trainSlice';
import TrainSearchForm from './components/TrainSearchForm';
import TrainResultsList from './components/TrainResultsList';
import TrainBookingForm from './components/TrainBookingForm';
import './TrainBooking.css';

// Dummy train data for demonstration
const DUMMY_TRAINS = [
  {
    id: 1,
    trainNumber: '12301',
    trainName: 'Rajdhani Express',
    from: { station: 'New Delhi', code: 'NDLS', time: '16:55' },
    to: { station: 'Mumbai Central', code: 'BCT', time: '08:35' },
    duration: '15h 40m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: {
      '1A': { available: 25, fare: 3500, status: 'available' },
      '2A': { available: 45, fare: 2200, status: 'available' },
      '3A': { available: 12, fare: 1500, status: 'available' },
      'SL': { available: 0, fare: 600, status: 'waitlist' },
    }
  },
  {
    id: 2,
    trainNumber: '12951',
    trainName: 'Mumbai Rajdhani',
    from: { station: 'Mumbai Central', code: 'BCT', time: '17:00' },
    to: { station: 'New Delhi', code: 'NDLS', time: '08:35' },
    duration: '15h 35m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: {
      '1A': { available: 18, fare: 3500, status: 'available' },
      '2A': { available: 32, fare: 2200, status: 'available' },
      '3A': { available: 8, fare: 1500, status: 'tatkal' },
      'SL': { available: 0, fare: 600, status: 'rac' },
    }
  },
  {
    id: 3,
    trainNumber: '12009',
    trainName: 'Shatabdi Express',
    from: { station: 'New Delhi', code: 'NDLS', time: '06:00' },
    to: { station: 'Bhopal', code: 'BPL', time: '13:50' },
    duration: '7h 50m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: {
      'CC': { available: 78, fare: 1200, status: 'available' },
      'EC': { available: 15, fare: 2400, status: 'available' },
    }
  },
  {
    id: 4,
    trainNumber: '12430',
    trainName: 'Lucknow AC SF',
    from: { station: 'New Delhi', code: 'NDLS', time: '22:15' },
    to: { station: 'Lucknow', code: 'LKO', time: '06:10' },
    duration: '7h 55m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: {
      '2A': { available: 52, fare: 1800, status: 'available' },
      '3A': { available: 95, fare: 1200, status: 'available' },
      'SL': { available: 150, fare: 450, status: 'available' },
    }
  },
  {
    id: 5,
    trainNumber: '12626',
    trainName: 'Kerala Express',
    from: { station: 'New Delhi', code: 'NDLS', time: '11:00' },
    to: { station: 'Thiruvananthapuram', code: 'TVC', time: '11:00' },
    duration: '48h 00m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: {
      '1A': { available: 10, fare: 5500, status: 'available' },
      '2A': { available: 28, fare: 3200, status: 'available' },
      '3A': { available: 65, fare: 2100, status: 'available' },
      'SL': { available: 180, fare: 850, status: 'available' },
    }
  }
];

const TrainBooking = () => {
  const dispatch = useDispatch();
  const { searchParams, searchResults, selectedTrain, loading, error } = useSelector(
    (state) => state.train
  );
  const [showResults, setShowResults] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    // Clear results when component unmounts
    return () => {
      dispatch(clearSearchResults());
    };
  }, [dispatch]);

  const handleSearch = async (searchData) => {
    dispatch(searchTrainsStart());
    setShowBookingForm(false);

    try {
      // TODO: Replace with actual API call
      // const response = await trainService.searchTrains(searchData);
      
      // Simulating API call with dummy data
      setTimeout(() => {
        // Filter trains based on search (dummy logic)
        const filteredTrains = DUMMY_TRAINS.filter(train => {
          if (searchData.class !== 'all') {
            return train.classes[searchData.class];
          }
          return true;
        });

        dispatch(searchTrainsSuccess(filteredTrains));
        setShowResults(true);
        
        if (filteredTrains.length === 0) {
          toast.info('No trains found for the selected route and date');
        } else {
          toast.success(`Found ${filteredTrains.length} trains`);
        }
      }, 1000);
    } catch (err) {
      dispatch(searchTrainsFailure(err.message || 'Failed to search trains'));
      toast.error('Failed to search trains. Please try again.');
    }
  };

  const handleSelectTrain = (train, selectedClass) => {
    dispatch(selectTrain({ ...train, selectedClass }));
    setShowBookingForm(true);
    // Scroll to booking form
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
    dispatch(clearSearchResults());
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToResults = () => {
    setShowBookingForm(false);
    dispatch(selectTrain(null));
  };

  return (
    <div className="train-booking-page">
      {/* Hero Section */}
      <section className="train-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-icon">
              <FaTrain />
            </div>
            <h1 className="hero-title">Book Train Tickets</h1>
            <p className="hero-subtitle">
              IRCTC Authorized Partner - Book tickets for all train classes
            </p>
          </div>
        </div>
      </section>

      {/* Search Form Section */}
      <section className="search-section">
        <div className="container">
          <div className="search-container">
            <TrainSearchForm 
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
                Available Trains ({searchResults.length})
              </h2>
              <p className="results-subtitle">
                Showing trains from <strong>{searchParams.from}</strong> to{' '}
                <strong>{searchParams.to}</strong> on{' '}
                <strong>{new Date(searchParams.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}</strong>
              </p>
            </div>
            <TrainResultsList 
              trains={searchResults}
              onSelectTrain={handleSelectTrain}
            />
          </div>
        </section>
      )}

      {/* Booking Form Section */}
      {showBookingForm && selectedTrain && (
        <section className="booking-section" id="booking-form">
          <div className="container">
            <TrainBookingForm 
              train={selectedTrain}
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
                  <FaClock />
                </div>
                <h3 className="feature-title">Instant Booking</h3>
                <p className="feature-description">
                  Book tickets instantly and get confirmation within seconds
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <FaRupeeSign />
                </div>
                <h3 className="feature-title">Best Prices</h3>
                <p className="feature-description">
                  Transparent pricing with no hidden charges
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <FaUsers />
                </div>
                <h3 className="feature-title">Multiple Passengers</h3>
                <p className="feature-description">
                  Book tickets for up to 6 passengers at once
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Info Section */}
      {!showResults && !showBookingForm && (
        <section className="info-section">
          <div className="container">
            <div className="info-content">
              <h2 className="info-title">Important Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <h4>Booking Guidelines</h4>
                  <ul>
                    <li>Tickets can be booked 120 days in advance</li>
                    <li>Tatkal booking opens at 10:00 AM (AC) and 11:00 AM (Non-AC)</li>
                    <li>Senior citizens get discounts on base fare</li>
                    <li>Children below 5 years travel free</li>
                  </ul>
                </div>
                <div className="info-item">
                  <h4>Cancellation Policy</h4>
                  <ul>
                    <li>Confirmed tickets: Refund based on time before departure</li>
                    <li>RAC tickets: Full refund if cancelled before chart preparation</li>
                    <li>Waitlisted tickets: Full refund automatically on cancellation</li>
                    <li>Tatkal tickets: No refund on cancellation</li>
                  </ul>
                </div>
                <div className="info-item">
                  <h4>Required Documents</h4>
                  <ul>
                    <li>Valid ID proof (Aadhar, PAN, Driving License, etc.)</li>
                    <li>Ticket must be carried during journey</li>
                    <li>E-ticket can be shown on mobile device</li>
                    <li>Original ID proof must match with ticket details</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default TrainBooking;
