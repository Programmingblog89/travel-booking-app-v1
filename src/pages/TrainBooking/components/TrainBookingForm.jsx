import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, FieldArray, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { 
  FaTrain, 
  FaUser, 
  FaPlus, 
  FaTrash, 
  FaArrowLeft,
  FaCheckCircle 
} from 'react-icons/fa';
import { 
  bookTrainTicketStart,
  bookTrainTicketSuccess,
  bookTrainTicketFailure 
} from '@store/slices/trainSlice';
import { addBooking } from '@store/slices/bookingSlice';
import { formatCurrency, generateBookingReference } from '@/utils/helpers';

const TrainBookingForm = ({ train, onComplete, onBack }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [showPayment, setShowPayment] = useState(false);

  const passengerValidationSchema = Yup.object({
    name: Yup.string()
      .min(3, 'Name must be at least 3 characters')
      .max(50, 'Name must not exceed 50 characters')
      .required('Name is required'),
    age: Yup.number()
      .min(1, 'Age must be at least 1')
      .max(120, 'Invalid age')
      .required('Age is required'),
    gender: Yup.string().required('Gender is required'),
    berth: Yup.string(),
  });

  const validationSchema = Yup.object({
    passengers: Yup.array()
      .of(passengerValidationSchema)
      .min(1, 'At least one passenger is required')
      .max(6, 'Maximum 6 passengers allowed'),
    contactEmail: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    contactPhone: Yup.string()
      .matches(/^[6-9]\d{9}$/, 'Invalid phone number')
      .required('Phone number is required'),
  });

  const handleSubmit = async (values) => {
    if (!isAuthenticated) {
      toast.error('Please login to book tickets');
      navigate('/login');
      return;
    }

    dispatch(bookTrainTicketStart());

    try {
      // TODO: Replace with actual API call
      // const response = await trainService.bookTicket(values);
      
      // Simulating API call
      setTimeout(() => {
        const bookingData = {
          id: Date.now(),
          type: 'train',
          bookingReference: generateBookingReference(),
          trainNumber: train.trainNumber,
          trainName: train.trainName,
          from: train.from,
          to: train.to,
          class: train.selectedClass,
          date: new Date().toISOString(),
          passengers: values.passengers,
          totalAmount: calculateTotal(values.passengers.length),
          status: 'confirmed',
          pnr: Math.floor(1000000000 + Math.random() * 9000000000).toString(),
          contactEmail: values.contactEmail,
          contactPhone: values.contactPhone,
          bookedAt: new Date().toISOString(),
        };

        dispatch(bookTrainTicketSuccess(bookingData));
        dispatch(addBooking(bookingData));
        
        toast.success('Booking confirmed successfully!');
        onComplete();
        navigate('/bookings');
      }, 2000);
    } catch (err) {
      dispatch(bookTrainTicketFailure(err.message || 'Booking failed'));
      toast.error('Booking failed. Please try again.');
    }
  };

  const calculateTotal = (passengerCount) => {
    const classData = train.classes[train.selectedClass];
    return classData.fare * passengerCount;
  };

  const berthPreferences = [
    { value: '', label: 'No Preference' },
    { value: 'lower', label: 'Lower Berth' },
    { value: 'middle', label: 'Middle Berth' },
    { value: 'upper', label: 'Upper Berth' },
    { value: 'side_lower', label: 'Side Lower' },
    { value: 'side_upper', label: 'Side Upper' },
  ];

  return (
    <div className="train-booking-form">
      {/* Booking Header */}
      <div className="booking-header">
        <button
          type="button"
          className="btn-back"
          onClick={onBack}
        >
          <FaArrowLeft /> Back to Results
        </button>
        <h2 className="booking-title">
          <FaTrain /> Complete Your Booking
        </h2>
      </div>

      {/* Train Summary */}
      <div className="train-summary-card">
        <div className="summary-header">
          <h3>{train.trainName}</h3>
          <span className="train-number">#{train.trainNumber}</span>
        </div>
        <div className="summary-details">
          <div className="summary-item">
            <span className="label">From:</span>
            <span className="value">{train.from.station}</span>
          </div>
          <div className="summary-item">
            <span className="label">To:</span>
            <span className="value">{train.to.station}</span>
          </div>
          <div className="summary-item">
            <span className="label">Class:</span>
            <span className="value">{train.selectedClass}</span>
          </div>
          <div className="summary-item">
            <span className="label">Fare per person:</span>
            <span className="value">
              {formatCurrency(train.classes[train.selectedClass].fare)}
            </span>
          </div>
        </div>
      </div>

      {/* Booking Form */}
      <Formik
        initialValues={{
          passengers: [
            { name: '', age: '', gender: '', berth: '' }
          ],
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
                                Full Name *
                              </label>
                              <Field
                                type="text"
                                name={`passengers.${index}.name`}
                                placeholder="Enter full name"
                                className="form-control"
                              />
                              <ErrorMessage
                                name={`passengers.${index}.name`}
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
                                min="1"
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
                                Berth Preference
                              </label>
                              <Field
                                as="select"
                                name={`passengers.${index}.berth`}
                                className="form-control"
                              >
                                {berthPreferences.map((pref) => (
                                  <option key={pref.value} value={pref.value}>
                                    {pref.label}
                                  </option>
                                ))}
                              </Field>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {values.passengers.length < 6 && (
                      <button
                        type="button"
                        className="btn btn-outline btn-add-passenger"
                        onClick={() => push({ name: '', age: '', gender: '', berth: '' })}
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
                  <span>Base Fare ({values.passengers.length} × {formatCurrency(train.classes[train.selectedClass].fare)})</span>
                  <span>{formatCurrency(calculateTotal(values.passengers.length))}</span>
                </div>
                <div className="fare-item">
                  <span>IRCTC Convenience Fee</span>
                  <span>{formatCurrency(20)}</span>
                </div>
                <div className="fare-item total">
                  <span>Total Amount</span>
                  <span>{formatCurrency(calculateTotal(values.passengers.length) + 20)}</span>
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

export default TrainBookingForm;
