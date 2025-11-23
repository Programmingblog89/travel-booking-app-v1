import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaLock, 
  FaEye, 
  FaEyeSlash 
} from 'react-icons/fa';
import { 
  registerStart, 
  registerSuccess, 
  registerFailure 
} from '@store/slices/authSlice';
import './Auth.css';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, 'Name must be at least 3 characters')
      .max(50, 'Name must not exceed 50 characters')
      .required('Name is required'),
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
      .required('Phone number is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'Password must contain at least one uppercase letter, one lowercase letter, and one number'
      )
      .required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm password is required'),
    termsAccepted: Yup.boolean()
      .oneOf([true], 'You must accept the terms and conditions')
      .required('You must accept the terms and conditions'),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    dispatch(registerStart());

    try {
      // TODO: Replace with actual API call to Spring Boot backend
      // const response = await authService.register(values);
      
      // Simulating API call with dummy data
      setTimeout(() => {
        const dummyResponse = {
          user: {
            id: 1,
            name: values.name,
            email: values.email,
            phone: values.phone,
          },
          token: 'dummy-jwt-token-' + Date.now(),
        };

        dispatch(registerSuccess(dummyResponse));
        toast.success('Registration successful! Welcome to TravelHub!');
        navigate('/');
      }, 1000);
    } catch (err) {
      dispatch(registerFailure(err.message || 'Registration failed'));
      toast.error(err.message || 'Registration failed');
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
              <h1 className="auth-info-title">Join TravelHub Today!</h1>
              <p className="auth-info-subtitle">
                Create your account and unlock exclusive benefits and seamless booking experience.
              </p>
              <div className="auth-info-features">
                <div className="info-feature">
                  <div className="feature-icon">🎯</div>
                  <div className="feature-text">Easy Booking Process</div>
                </div>
                <div className="info-feature">
                  <div className="feature-icon">💰</div>
                  <div className="feature-text">Exclusive Deals & Offers</div>
                </div>
                <div className="info-feature">
                  <div className="feature-icon">🔒</div>
                  <div className="feature-text">100% Secure Payments</div>
                </div>
                <div className="info-feature">
                  <div className="feature-icon">📱</div>
                  <div className="feature-text">Instant Notifications</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Form */}
          <div className="auth-form-section">
            <div className="auth-form-container">
              <div className="auth-form-header">
                <h2 className="auth-form-title">Create Account</h2>
                <p className="auth-form-subtitle">
                  Fill in your details to get started
                </p>
              </div>

              <Formik
                initialValues={{
                  name: '',
                  email: '',
                  phone: '',
                  password: '',
                  confirmPassword: '',
                  termsAccepted: false,
                }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form className="auth-form">
                    {/* Name Field */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">
                        Full Name
                      </label>
                      <div className="input-with-icon">
                        <FaUser className="input-icon" />
                        <Field
                          type="text"
                          id="name"
                          name="name"
                          placeholder="Enter your full name"
                          className="form-control"
                        />
                      </div>
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="form-error"
                      />
                    </div>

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

                    {/* Phone Field */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">
                        Phone Number
                      </label>
                      <div className="input-with-icon">
                        <FaPhone className="input-icon" />
                        <Field
                          type="tel"
                          id="phone"
                          name="phone"
                          placeholder="Enter 10-digit phone number"
                          className="form-control"
                        />
                      </div>
                      <ErrorMessage
                        name="phone"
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
                          placeholder="Create a strong password"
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

                    {/* Confirm Password Field */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="confirmPassword">
                        Confirm Password
                      </label>
                      <div className="input-with-icon">
                        <FaLock className="input-icon" />
                        <Field
                          type={showConfirmPassword ? 'text' : 'password'}
                          id="confirmPassword"
                          name="confirmPassword"
                          placeholder="Re-enter your password"
                          className="form-control"
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                      <ErrorMessage
                        name="confirmPassword"
                        component="div"
                        className="form-error"
                      />
                    </div>

                    {/* Terms & Conditions */}
                    <div className="form-group">
                      <label className="checkbox-label">
                        <Field type="checkbox" name="termsAccepted" />
                        <span>
                          I agree to the{' '}
                          <Link to="/terms" className="auth-link">
                            Terms & Conditions
                          </Link>{' '}
                          and{' '}
                          <Link to="/privacy" className="auth-link">
                            Privacy Policy
                          </Link>
                        </span>
                      </label>
                      <ErrorMessage
                        name="termsAccepted"
                        component="div"
                        className="form-error"
                      />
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
                          Creating Account...
                        </span>
                      ) : (
                        'Create Account'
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
                        Sign up with Google
                      </button>
                    </div>

                    {/* Login Link */}
                    <div className="auth-footer">
                      <p>
                        Already have an account?{' '}
                        <Link to="/login" className="auth-link">
                          Login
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

export default Register;
