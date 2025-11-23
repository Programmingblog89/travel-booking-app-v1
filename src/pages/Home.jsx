import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaTrain, 
  FaPlane, 
  FaBus, 
  FaSubway, 
  FaHotel, 
  FaMobileAlt, 
  FaFileInvoiceDollar,
  FaShieldAlt,
  FaClock,
  FaHeadset,
  FaStar
} from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const services = [
    {
      id: 'train',
      title: 'Train Tickets',
      description: 'Book IRCTC train tickets for all classes',
      icon: <FaTrain />,
      path: '/trains',
      color: '#ef4444',
      features: ['IRCTC Partner', 'Instant Booking', 'PNR Status']
    },
    {
      id: 'flight',
      title: 'Flight Tickets',
      description: 'Domestic and international flights',
      icon: <FaPlane />,
      path: '/flights',
      color: '#3b82f6',
      features: ['Best Prices', 'All Airlines', 'Easy Cancellation']
    },
    {
      id: 'bus',
      title: 'Bus Tickets',
      description: 'Book buses across India',
      icon: <FaBus />,
      path: '/buses',
      color: '#10b981',
      features: ['AC/Non-AC', 'Live Tracking', 'Easy Refunds']
    },
    {
      id: 'metro',
      title: 'Metro Cards',
      description: 'Metro and UDC tickets',
      icon: <FaSubway />,
      path: '/metro',
      color: '#f59e0b',
      features: ['QR Tickets', 'All Cities', 'Instant Access']
    },
    {
      id: 'hotel',
      title: 'Hotels',
      description: 'Book hotels worldwide',
      icon: <FaHotel />,
      path: '/hotels',
      color: '#8b5cf6',
      features: ['Best Deals', 'Verified Hotels', 'Free Cancellation']
    },
    {
      id: 'recharge',
      title: 'Recharge',
      description: 'Mobile and DTH recharge',
      icon: <FaMobileAlt />,
      path: '/recharge',
      color: '#ec4899',
      features: ['All Operators', 'Instant Recharge', 'Best Plans']
    },
    {
      id: 'bills',
      title: 'Bill Payments',
      description: 'Pay all utility bills',
      icon: <FaFileInvoiceDollar />,
      path: '/bill-payment',
      color: '#06b6d4',
      features: ['Electricity', 'Gas', 'Water & More']
    },
  ];

  const features = [
    {
      icon: <FaShieldAlt />,
      title: 'Secure Payments',
      description: '100% secure and encrypted transactions'
    },
    {
      icon: <FaClock />,
      title: '24/7 Service',
      description: 'Book anytime, anywhere'
    },
    {
      icon: <FaHeadset />,
      title: 'Customer Support',
      description: 'Round the clock assistance'
    },
    {
      icon: <FaStar />,
      title: 'Best Prices',
      description: 'Competitive pricing guaranteed'
    }
  ];

  const stats = [
    { value: '10M+', label: 'Happy Customers' },
    { value: '50M+', label: 'Bookings' },
    { value: '500+', label: 'Cities Covered' },
    { value: '4.8', label: 'Average Rating' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="container">
            <div className="hero-text">
              <h1 className="hero-title">
                Your Complete Travel & Utility Hub
              </h1>
              <p className="hero-subtitle">
                Book trains, flights, buses, hotels and manage all your bill payments 
                in one place. Fast, secure, and convenient.
              </p>
              <div className="hero-buttons">
                <Link to="/trains" className="btn btn-primary btn-lg">
                  Book Now
                </Link>
                <Link to="/about" className="btn btn-outline btn-lg">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Everything you need for travel and daily utilities
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <Link 
                key={service.id} 
                to={service.path} 
                className="service-card"
                style={{ '--service-color': service.color }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
                <span className="service-link-text">Book Now →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Us?</h2>
            <p className="section-subtitle">
              Experience the best in class service
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-subtitle">
              Join millions of happy customers and experience hassle-free booking
            </p>
            <Link to="/register" className="btn btn-primary btn-lg">
              Sign Up Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
