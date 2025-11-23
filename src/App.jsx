import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import store from './store';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import TrainBooking from './pages/TrainBooking/TrainBooking';
import FlightBooking from './pages/FlightBooking/FlightBooking';
// import BusBooking from './pages/BusBooking/BusBooking'; // Commented out - not yet complete
// import MetroBooking from './pages/MetroBooking/MetroBooking'; // Not created yet
// import HotelBooking from './pages/HotelBooking/HotelBooking'; // Not created yet
// import Recharge from './pages/Recharge/Recharge'; // Not created yet
// import BillPayment from './pages/BillPayment/BillPayment'; // Not created yet
// import Bookings from './pages/Bookings/Bookings'; // Not created yet
// import Profile from './pages/Profile/Profile'; // Not created yet
import ProtectedRoute from './components/ProtectedRoute';

// Placeholder component for pages under construction
const ComingSoon = ({ title }) => (
  <div style={{
    minHeight: '80vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    textAlign: 'center'
  }}>
    <div style={{
      fontSize: '4rem',
      marginBottom: '1rem'
    }}>🚧</div>
    <h1 style={{
      fontSize: '2.5rem',
      fontWeight: '700',
      color: '#1f2937',
      marginBottom: '1rem'
    }}>
      {title}
    </h1>
    <p style={{
      fontSize: '1.125rem',
      color: '#6b7280',
      maxWidth: '600px',
      lineHeight: '1.6'
    }}>
      This module is currently under development and will be available soon.
      In the meantime, check out our fully functional Train and Flight booking modules!
    </p>
    <div style={{
      marginTop: '2rem',
      display: 'flex',
      gap: '1rem',
      flexWrap: 'wrap',
      justifyContent: 'center'
    }}>
      <a href="/trains" style={{
        padding: '0.75rem 1.5rem',
        background: '#dc2626',
        color: 'white',
        borderRadius: '0.5rem',
        textDecoration: 'none',
        fontWeight: '600',
        transition: 'transform 0.3s ease'
      }}>
        🚆 Book Trains
      </a>
      <a href="/flights" style={{
        padding: '0.75rem 1.5rem',
        background: '#3b82f6',
        color: 'white',
        borderRadius: '0.5rem',
        textDecoration: 'none',
        fontWeight: '600',
        transition: 'transform 0.3s ease'
      }}>
        ✈️ Book Flights
      </a>
      <a href="/" style={{
        padding: '0.75rem 1.5rem',
        background: '#10b981',
        color: 'white',
        borderRadius: '0.5rem',
        textDecoration: 'none',
        fontWeight: '600',
        transition: 'transform 0.3s ease'
      }}>
        🏠 Go Home
      </a>
    </div>
  </div>
);

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            
            {/* ✅ COMPLETED MODULES */}
            <Route path="trains" element={<TrainBooking />} />
            <Route path="flights" element={<FlightBooking />} />
            
            {/* 🚧 MODULES UNDER CONSTRUCTION */}
            <Route path="buses" element={<ComingSoon title="Bus Booking - Coming Soon" />} />
            <Route path="metro" element={<ComingSoon title="Metro Booking - Coming Soon" />} />
            <Route path="hotels" element={<ComingSoon title="Hotel Booking - Coming Soon" />} />
            <Route path="recharge" element={<ComingSoon title="Mobile Recharge - Coming Soon" />} />
            <Route path="bill-payment" element={<ComingSoon title="Bill Payment - Coming Soon" />} />
            
            {/* 🔒 PROTECTED ROUTES - Coming Soon */}
            <Route 
              path="bookings" 
              element={
                <ProtectedRoute>
                  <ComingSoon title="My Bookings - Coming Soon" />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="profile" 
              element={
                <ProtectedRoute>
                  <ComingSoon title="My Profile - Coming Soon" />
                </ProtectedRoute>
              } 
            />
          </Route>
        </Routes>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </Router>
    </Provider>
  );
}

export default App;