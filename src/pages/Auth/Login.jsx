import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { loginStart, loginSuccess, loginFailure } from '@store/slices/authSlice';
import './Auth.css';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    dispatch(loginStart());

    try {
      // TODO: Replace with actual API call to Spring Boot backend
      // const response = await authService.login(values);
      
      // Simulating API call with dummy data
      setTimeout(() => {
        const dummyResponse = {
          user: {
            id: 1,
            name: 'John Doe',
            email: values.email,
            phone: '+91 9876543210',
          },
          token: 'dummy-jwt-token-' + Date.now(),
        };

        dispatch(loginSuccess(dummyResponse));
        toast.success('Login successful!');
        navigate('/');
      }, 1000);
    } catch (err) {
      dispatch(loginFailure(err.message || 'Login failed'));
      toast.error(err.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-content">
          {/* Left Section - Info */}
          <div className="auth-info">
            <div className="auth-info-content">
              <h1 className="auth-info-title">Welcome Back!</h1>
              <p className="auth-info-subtitle">
                Login to access your bookings and continue your journey with us.
              </p>
              <div className="auth-info-features">
                <div className="info-feature">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">Quick & Easy Booking</div>
                </div>
                <div className="info-feature">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">Secure Payments</div>
                </div>
                <div className="info-feature">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">24/7 Support</div>
                </div>
                <div className="info-feature">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">Best Deals & Offers</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Form */}
          <div className="auth-form-section">
            <div className="auth-form-container">
              <div className="auth-form-header">
                <h2 className="auth-form-title">Login</h2>
                <p className="auth-form-subtitle">
                  Enter your credentials to access your account
                </p>
              </div>

              <Formik
                initialValues={{ email: '', password: '' }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form className="auth-form">
                    {/* Email Field */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="email">
                        Email Address
                      </label>
                      <div className="input-with-icon">
                        <FaEnvelope className="input-icon" />
                        <Field
                          type="email"
                          id="email"
                          name="email"
                          placeholder="Enter your email"
                          className="form-control"
                        />
                      </div>
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="form-error"
                      />
                    </div>

                    {/* Password Field */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="password">
                        Password
                      </label>
                      <div className="input-with-icon">
                        <FaLock className="input-icon" />
                        <Field
                          type={showPassword ? 'text' : 'password'}
                          id="password"
                          name="password"
                          placeholder="Enter your password"
                          className="form-control"
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                      <ErrorMessage
                        name="password"
                        component="div"
                        className="form-error"
                      />
                    </div>

                    {/* Remember & Forgot */}
                    <div className="form-options">
                      <label className="checkbox-label">
                        <input type="checkbox" />
                        <span>Remember me</span>
                      </label>
                      <Link to="/forgot-password" className="forgot-link">
                        Forgot Password?
                      </Link>
                    </div>

                    {/* Error Display */}
                    {error && (
                      <div className="alert alert-danger">
                        {error}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="btn btn-primary btn-block btn-lg"
                      disabled={isSubmitting || loading}
                    >
                      {loading ? (
                        <span className="btn-loading">
                          <span className="spinner"></span>
                          Logging in...
                        </span>
                      ) : (
                        'Login'
                      )}
                    </button>

                    {/* Divider */}
                    <div className="auth-divider">
                      <span>OR</span>
                    </div>

                    {/* Social Login */}
                    <div className="social-login">
                      <button type="button" className="btn-social btn-google">
                        <img
                          src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                          alt="Google"
                        />
                        Continue with Google
                      </button>
                    </div>

                    {/* Register Link */}
                    <div className="auth-footer">
                      <p>
                        Don't have an account?{' '}
                        <Link to="/register" className="auth-link">
                          Sign up
                        </Link>
                      </p>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
