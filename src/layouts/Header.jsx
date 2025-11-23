import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '@store/slices/authSlice';
import { 
  FaTrain, 
  FaPlane, 
  FaBus, 
  FaSubway, 
  FaHotel, 
  FaMobileAlt, 
  FaFileInvoiceDollar,
  FaBars,
  FaTimes,
  FaUser,
  FaHistory,
  FaSignOutAlt,
  FaHome
} from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setUserMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navItems = [
    { path: '/trains', icon: <FaTrain />, label: 'Trains' },
    { path: '/flights', icon: <FaPlane />, label: 'Flights' },
    { path: '/buses', icon: <FaBus />, label: 'Buses' },
    { path: '/metro', icon: <FaSubway />, label: 'Metro' },
    { path: '/hotels', icon: <FaHotel />, label: 'Hotels' },
    { path: '/recharge', icon: <FaMobileAlt />, label: 'Recharge' },
    { path: '/bill-payment', icon: <FaFileInvoiceDollar />, label: 'Bill Payment' },
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo" onClick={closeMenu}>
            <div className="logo-icon">
              <FaHome />
            </div>
            <span className="logo-text">TravelHub</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-desktop">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="nav-item"
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="header-right">
            {isAuthenticated ? (
              <div className="user-menu">
                <button
                  className="user-menu-btn"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  <FaUser />
                  <span>{user?.name || 'User'}</span>
                </button>
                
                {userMenuOpen && (
                  <div className="user-menu-dropdown">
                    <Link
                      to="/profile"
                      className="dropdown-item"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <FaUser />
                      <span>My Profile</span>
                    </Link>
                    <Link
                      to="/bookings"
                      className="dropdown-item"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <FaHistory />
                      <span>My Bookings</span>
                    </Link>
                    <button
                      className="dropdown-item"
                      onClick={handleLogout}
                    >
                      <FaSignOutAlt />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="btn btn-outline btn-sm">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button className="mobile-menu-btn" onClick={toggleMenu}>
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="nav-mobile">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="nav-item-mobile"
                onClick={closeMenu}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            ))}
            
            {!isAuthenticated && (
              <div className="mobile-auth-buttons">
                <Link to="/login" className="btn btn-outline btn-block" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-block" onClick={closeMenu}>
                  Sign Up
                </Link>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
