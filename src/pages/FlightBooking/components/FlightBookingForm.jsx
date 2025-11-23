import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, FieldArray, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { 
  FaPlane, 
  FaUser, 
  FaPlus, 
  FaTrash, 
  FaArrowLeft,
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa';
import { 
  bookFlightTicketStart,
  bookFlightTicketSuccess,
  bookFlightTicketFailure 
} from '@store/slices/flightSlice';
import { addBooking } from '@store/slices/bookingSlice';
import { formatCurrency, generateBookingReference } from '@/utils/helpers';

const FlightBookingForm = ({ outboundFlight, returnFlight, tripType, onComplete, onBack }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const passengerValidationSchema = Yup.object({
    firstName: Yup.string()
      .min(2, 'First name must be at least 2 characters')
      .max(50, 'First name must not exceed 50 characters')
      .required('First name is required'),
    lastName: Yup.string()
      .min(2, 'Last name must be at least 2 characters')
      .max(50, 'Last name must not exceed 50 characters')
      .required('Last name is required'),
    age: Yup.number()
      .min(0, 'Invalid age')
      .max(120, 'Invalid age')
      .required('Age is required'),
    gender: Yup.string().required('Gender is required'),
    nationality: Yup.string().required('Nationality is required'),
  });

  const validationSchema = Yup.object({
    passengers: Yup.array()
      .of(passengerValidationSchema)
      .min(1, 'At least one passenger is required'),
    contactEmail: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    contactPhone: Yup.string()
      .matches(/^[6-9]\d{9}$/, 'Invalid phone number')
      .required('Phone number is required'),
  });

  const handleSubmit = async (values) => {
    if (!isAuthenticated) {
      toast.error('Please login to book flights');
      navigate('/login');
      return;
    }

    dispatch(bookFlightTicketStart());

    try {
      // TODO: Replace with actual API call
      // const response = await flightService.bookTicket(values);
      
      // Simulating API call
      setTimeout(() => {
        const bookingData = {
          id: Date.now(),
          type: 'flight',
          bookingReference: generateBookingReference(),
          outboundFlight: {
            flightNumber: outboundFlight.flightNumber,
            airline: outboundFlight.airline,
            from: outboundFlight.from,
            to: outboundFlight.to,
            class: outboundFlight.selectedClass,
          },
          returnFlight: returnFlight ? {
            flightNumber: returnFlight.flightNumber,
            airline: returnFlight.airline,
            from: returnFlight.from,
            to: returnFlight.to,
            class: returnFlight.selectedClass,
          } : null,
          tripType,
          date: new Date().toISOString(),
          passengers: values.passengers,
          totalAmount: calculateTotal(),
          status: 'confirmed',
          contactEmail: values.contactEmail,
          contactPhone: values.contactPhone,
          bookedAt: new Date().toISOString(),
        };

        dispatch(bookFlightTicketSuccess(bookingData));
        dispatch(addBooking(bookingData));
        
        toast.success('Flight booking confirmed successfully!');
        onComplete();
        navigate('/bookings');
      }, 2000);
    } catch (err) {
      dispatch(bookFlightTicketFailure(err.message || 'Booking failed'));
      toast.error('Booking failed. Please try again.');
    }
  };

  const calculateTotal = () => {
    const outboundFare = outboundFlight.classes[outboundFlight.selectedClass].fare;
    const returnFare = returnFlight ? returnFlight.classes[returnFlight.selectedClass].fare : 0;
    return outboundFare + returnFare + 500; // 500 is convenience fee
  };

  const getInitialPassengers = () => {
    // Based on search params, create initial passenger array
    return [{ firstName: '', lastName: '', age: '', gender: '', nationality: 'Indian' }];
  };

  return (
    <div className="flight-booking-form">
      {/* Booking Header */}
      <div className="booking-header">
        <button
          type="button"
          className="btn-back"
          onClick={onBack}
        >
          <FaArrowLeft /> Back to Flights
        </button>
        <h2 className="booking-title">
          <FaPlane /> Complete Your Booking
        </h2>
      </div>

      {/* Flight Summary */}
      <div className="flights-summary">
        {/* Outbound Flight */}
        <div className="flight-summary-card outbound">
          <div className="summary-header">
            <h3>
              <FaPlane className="outbound-icon" /> Outbound Flight
            </h3>
            <span className="flight-badge">Departure</span>
          </div>
          <div className="summary-content">
            <div className="summary-airline">
              <span className="airline-logo">{outboundFlight.logo}</span>
              <div>
                <h4>{outboundFlight.airline}</h4>
                <p>{outboundFlight.flightNumber} • {outboundFlight.selectedClass}</p>
              </div>
            </div>
            <div className="summary-route">
              <div className="route-detail">
                <span className="time">{outboundFlight.from.time}</span>
                <span className="city">{outboundFlight.from.city}</span>
                <span className="code">{outboundFlight.from.code}</span>
              </div>
              <div className="route-arrow">
                <FaArrowRight />
                <span className="duration">{outboundFlight.duration}</span>
              </div>
              <div className="route-detail">
                <span className="time">{outboundFlight.to.time}</span>
                <span className="city">{outboundFlight.to.city}</span>
                <span className="code">{outboundFlight.to.code}</span>
              </div>
            </div>
            <div className="summary-fare">
              <span className="fare-label">Fare:</span>
              <span className="fare-amount">
                {formatCurrency(outboundFlight.classes[outboundFlight.selectedClass].fare)}
              </span>
            </div>
          </div>
        </div>

        {/* Return Flight */}
        {returnFlight && (
          <div className="flight-summary-card return">
            <div className="summary-header">
              <h3>
                <FaPlane className="return-icon" /> Return Flight
              </h3>
              <span className="flight-badge return">Return</span>
            </div>
            <div className="summary-content">
              <div className="summary-airline">
                <span className="airline-logo">{returnFlight.logo}</span>
                <div>
                  <h4>{returnFlight.airline}</h4>
                  <p>{returnFlight.flightNumber} • {returnFlight.selectedClass}</p>
                </div>
              </div>
              <div className="summary-route">
                <div className="route-detail">
                  <span className="time">{returnFlight.from.time}</span>
                  <span className="city">{returnFlight.from.city}</span>
                  <span className="code">{returnFlight.from.code}</span>
                </div>
                <div className="route-arrow">
                  <FaArrowRight />
                  <span className="duration">{returnFlight.duration}</span>
                </div>
                <div className="route-detail">
                  <span className="time">{returnFlight.to.time}</span>
                  <span className="city">{returnFlight.to.city}</span>
                  <span className="code">{returnFlight.to.code}</span>
                </div>
              </div>
              <div className="summary-fare">
                <span className="fare-label">Fare:</span>
                <span className="fare-amount">
                  {formatCurrency(returnFlight.classes[returnFlight.selectedClass].fare)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Booking Form */}
      <Formik
        initialValues={{
          passengers: getInitialPassengers(),
          contactEmail: user?.email || '',
          contactPhone: user?.phone || '',
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, isSubmitting }) => (
          <Form className="booking-form">
            {/* Passengers Section */}
            <div className="form-section">
              <h3 className="section-title">
                <FaUser /> Passenger Details
              </h3>
              
              <FieldArray name="passengers">
                {({ push, remove }) => (
                  <div className="passengers-list">
                    {values.passengers.map((passenger, index) => (
                      <div key={index} className="passenger-card">
                        <div className="passenger-header">
                          <h4>Passenger {index + 1}</h4>
                          {values.passengers.length > 1 && (
                            <button
                              type="button"
                              className="btn-remove"
                              onClick={() => remove(index)}
                            >
                              <FaTrash />
                            </button>
                          )}
                        </div>

                        <div className="passenger-form">
                          <div className="form-row">
                            <div className="form-group">
                              <label className="form-label">
                                First Name *
                              </label>
                              <Field
                                type="text"
                                name={`passengers.${index}.firstName`}
                                placeholder="First name"
                                className="form-control"
                              />
                              <ErrorMessage
                                name={`passengers.${index}.firstName`}
                                component="div"
                                className="form-error"
                              />
                            </div>

                            <div className="form-group">
                              <label className="form-label">
                                Last Name *
                              </label>
                              <Field
                                type="text"
                                name={`passengers.${index}.lastName`}
                                placeholder="Last name"
                                className="form-control"
                              />
                              <ErrorMessage
                                name={`passengers.${index}.lastName`}
                                component="div"
                                className="form-error"
                              />
                            </div>

                            <div className="form-group">
                              <label className="form-label">
                                Age *
                              </label>
                              <Field
                                type="number"
                                name={`passengers.${index}.age`}
                                placeholder="Age"
                                className="form-control"
                                min="0"
                                max="120"
                              />
                              <ErrorMessage
                                name={`passengers.${index}.age`}
                                component="div"
                                className="form-error"
                              />
                            </div>

                            <div className="form-group">
                              <label className="form-label">
                                Gender *
                              </label>
                              <Field
                                as="select"
                                name={`passengers.${index}.gender`}
                                className="form-control"
                              >
                                <option value="">Select</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                              </Field>
                              <ErrorMessage
                                name={`passengers.${index}.gender`}
                                component="div"
                                className="form-error"
                              />
                            </div>

                            <div className="form-group">
                              <label className="form-label">
                                Nationality *
                              </label>
                              <Field
                                type="text"
                                name={`passengers.${index}.nationality`}
                                placeholder="Nationality"
                                className="form-control"
                              />
                              <ErrorMessage
                                name={`passengers.${index}.nationality`}
                                component="div"
                                className="form-error"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {values.passengers.length < 9 && (
                      <button
                        type="button"
                        className="btn btn-outline btn-add-passenger"
                        onClick={() => push({ firstName: '', lastName: '', age: '', gender: '', nationality: 'Indian' })}
                      >
                        <FaPlus /> Add Passenger
                      </button>
                    )}
                  </div>
                )}
              </FieldArray>
            </div>

            {/* Contact Details */}
            <div className="form-section">
              <h3 className="section-title">Contact Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    Email Address *
                  </label>
                  <Field
                    type="email"
                    name="contactEmail"
                    placeholder="Enter email"
                    className="form-control"
                  />
                  <ErrorMessage
                    name="contactEmail"
                    component="div"
                    className="form-error"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Phone Number *
                  </label>
                  <Field
                    type="tel"
                    name="contactPhone"
                    placeholder="10-digit mobile number"
                    className="form-control"
                  />
                  <ErrorMessage
                    name="contactPhone"
                    component="div"
                    className="form-error"
                  />
                </div>
              </div>
            </div>

            {/* Fare Summary */}
            <div className="fare-summary">
              <h3 className="summary-title">Fare Summary</h3>
              <div className="fare-details">
                <div className="fare-item">
                  <span>Outbound Flight ({outboundFlight.selectedClass})</span>
                  <span>{formatCurrency(outboundFlight.classes[outboundFlight.selectedClass].fare)}</span>
                </div>
                {returnFlight && (
                  <div className="fare-item">
                    <span>Return Flight ({returnFlight.selectedClass})</span>
                    <span>{formatCurrency(returnFlight.classes[returnFlight.selectedClass].fare)}</span>
                  </div>
                )}
                <div className="fare-item">
                  <span>Convenience Fee</span>
                  <span>{formatCurrency(500)}</span>
                </div>
                <div className="fare-item total">
                  <span>Total Amount</span>
                  <span>{formatCurrency(calculateTotal())}</span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="btn-loading">
                    <span className="spinner"></span>
                    Processing Booking...
                  </span>
                ) : (
                  <>
                    <FaCheckCircle /> Proceed to Payment
                  </>
                )}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default FlightBookingForm;
