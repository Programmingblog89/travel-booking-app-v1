import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaExchangeAlt, FaSearch, FaPlus, FaMinus } from 'react-icons/fa';
import { FLIGHT_CLASSES } from '@/utils/constants';

const FlightSearchForm = ({ onSearch, loading, initialValues }) => {
  const [swapCities, setSwapCities] = useState(false);

  // Popular cities for flights
  const popularCities = [
    { code: 'DEL', name: 'Delhi' },
    { code: 'BOM', name: 'Mumbai' },
    { code: 'BLR', name: 'Bangalore' },
    { code: 'MAA', name: 'Chennai' },
    { code: 'HYD', name: 'Hyderabad' },
    { code: 'CCU', name: 'Kolkata' },
    { code: 'AMD', name: 'Ahmedabad' },
    { code: 'PNQ', name: 'Pune' },
    { code: 'GOI', name: 'Goa' },
    { code: 'COK', name: 'Kochi' },
    { code: 'DXB', name: 'Dubai' },
    { code: 'SIN', name: 'Singapore' },
    { code: 'BKK', name: 'Bangkok' },
    { code: 'LHR', name: 'London' },
    { code: 'JFK', name: 'New York' },
  ];

  const validationSchema = Yup.object({
    from: Yup.string().required('Departure city is required'),
    to: Yup.string()
      .required('Destination city is required')
      .notOneOf([Yup.ref('from')], 'Destination must be different from departure'),
    departDate: Yup.date()
      .min(new Date(), 'Date cannot be in the past')
      .required('Departure date is required'),
    returnDate: Yup.date()
      .when('tripType', {
        is: 'roundTrip',
        then: (schema) => schema
          .min(Yup.ref('departDate'), 'Return date must be after departure date')
          .required('Return date is required for round trip'),
      })
      .nullable(),
    tripType: Yup.string().required('Trip type is required'),
    passengers: Yup.object({
      adults: Yup.number().min(1, 'At least 1 adult required').required(),
      children: Yup.number().min(0).max(9).required(),
      infants: Yup.number().min(0).max(9).required(),
    }),
    class: Yup.string().required('Class is required'),
  });

  const handleSwap = (values, setFieldValue) => {
    setSwapCities(true);
    const temp = values.from;
    setFieldValue('from', values.to);
    setFieldValue('to', temp);
    setTimeout(() => setSwapCities(false), 300);
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMinReturnDate = (departDate) => {
    if (!departDate) return getMinDate();
    return departDate;
  };

  const getTotalPassengers = (passengers) => {
    return passengers.adults + passengers.children + passengers.infants;
  };

  return (
    <div className="flight-search-form">
      <Formik
        initialValues={initialValues || {
          from: '',
          to: '',
          departDate: new Date().toISOString().split('T')[0],
          returnDate: null,
          tripType: 'oneWay',
          passengers: {
            adults: 1,
            children: 0,
            infants: 0,
          },
          class: 'economy',
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          onSearch(values);
        }}
        enableReinitialize
      >
        {({ values, setFieldValue }) => (
          <Form className="search-form">
            {/* Trip Type Toggle */}
            <div className="trip-type-toggle">
              <button
                type="button"
                className={`toggle-btn ${values.tripType === 'oneWay' ? 'active' : ''}`}
                onClick={() => {
                  setFieldValue('tripType', 'oneWay');
                  setFieldValue('returnDate', null);
                }}
              >
                One Way
              </button>
              <button
                type="button"
                className={`toggle-btn ${values.tripType === 'roundTrip' ? 'active' : ''}`}
                onClick={() => setFieldValue('tripType', 'roundTrip')}
              >
                Round Trip
              </button>
            </div>

            <div className="form-row">
              {/* From City */}
              <div className="form-group">
                <label className="form-label" htmlFor="from">
                  From
                </label>
                <Field
                  as="select"
                  id="from"
                  name="from"
                  className="form-control"
                >
                  <option value="">Select Departure City</option>
                  {popularCities.map((city) => (
                    <option key={city.code} value={city.name}>
                      {city.name} ({city.code})
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="from" component="div" className="form-error" />
              </div>

              {/* Swap Button */}
              <div className="swap-button-container">
                <button
                  type="button"
                  className={`swap-button ${swapCities ? 'swapping' : ''}`}
                  onClick={() => handleSwap(values, setFieldValue)}
                  disabled={!values.from || !values.to}
                >
                  <FaExchangeAlt />
                </button>
              </div>

              {/* To City */}
              <div className="form-group">
                <label className="form-label" htmlFor="to">
                  To
                </label>
                <Field
                  as="select"
                  id="to"
                  name="to"
                  className="form-control"
                >
                  <option value="">Select Destination City</option>
                  {popularCities.map((city) => (
                    <option key={city.code} value={city.name}>
                      {city.name} ({city.code})
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="to" component="div" className="form-error" />
              </div>

              {/* Departure Date */}
              <div className="form-group">
                <label className="form-label" htmlFor="departDate">
                  Departure Date
                </label>
                <Field
                  type="date"
                  id="departDate"
                  name="departDate"
                  className="form-control"
                  min={getMinDate()}
                />
                <ErrorMessage name="departDate" component="div" className="form-error" />
              </div>

              {/* Return Date */}
              {values.tripType === 'roundTrip' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="returnDate">
                    Return Date
                  </label>
                  <Field
                    type="date"
                    id="returnDate"
                    name="returnDate"
                    className="form-control"
                    min={getMinReturnDate(values.departDate)}
                  />
                  <ErrorMessage name="returnDate" component="div" className="form-error" />
                </div>
              )}
            </div>

            <div className="form-row">
              {/* Passengers */}
              <div className="form-group">
                <label className="form-label">
                  Passengers
                </label>
                <div className="passengers-dropdown">
                  <div className="passengers-display">
                    <span className="passenger-count">
                      {getTotalPassengers(values.passengers)} Passenger(s)
                    </span>
                    <span className="passenger-details">
                      {values.passengers.adults} Adult, {values.passengers.children} Child, {values.passengers.infants} Infant
                    </span>
                  </div>
                  <div className="passengers-selector">
                    {/* Adults */}
                    <div className="passenger-type">
                      <div className="passenger-info">
                        <span className="passenger-label">Adults</span>
                        <span className="passenger-subtext">(12+ years)</span>
                      </div>
                      <div className="passenger-controls">
                        <button
                          type="button"
                          className="control-btn"
                          onClick={() => {
                            if (values.passengers.adults > 1) {
                              setFieldValue('passengers.adults', values.passengers.adults - 1);
                            }
                          }}
                          disabled={values.passengers.adults <= 1}
                        >
                          <FaMinus />
                        </button>
                        <span className="passenger-value">{values.passengers.adults}</span>
                        <button
                          type="button"
                          className="control-btn"
                          onClick={() => {
                            if (getTotalPassengers(values.passengers) < 9) {
                              setFieldValue('passengers.adults', values.passengers.adults + 1);
                            }
                          }}
                          disabled={getTotalPassengers(values.passengers) >= 9}
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>

                    {/* Children */}
                    <div className="passenger-type">
                      <div className="passenger-info">
                        <span className="passenger-label">Children</span>
                        <span className="passenger-subtext">(2-12 years)</span>
                      </div>
                      <div className="passenger-controls">
                        <button
                          type="button"
                          className="control-btn"
                          onClick={() => {
                            if (values.passengers.children > 0) {
                              setFieldValue('passengers.children', values.passengers.children - 1);
                            }
                          }}
                          disabled={values.passengers.children <= 0}
                        >
                          <FaMinus />
                        </button>
                        <span className="passenger-value">{values.passengers.children}</span>
                        <button
                          type="button"
                          className="control-btn"
                          onClick={() => {
                            if (getTotalPassengers(values.passengers) < 9) {
                              setFieldValue('passengers.children', values.passengers.children + 1);
                            }
                          }}
                          disabled={getTotalPassengers(values.passengers) >= 9}
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>

                    {/* Infants */}
                    <div className="passenger-type">
                      <div className="passenger-info">
                        <span className="passenger-label">Infants</span>
                        <span className="passenger-subtext">(Below 2 years)</span>
                      </div>
                      <div className="passenger-controls">
                        <button
                          type="button"
                          className="control-btn"
                          onClick={() => {
                            if (values.passengers.infants > 0) {
                              setFieldValue('passengers.infants', values.passengers.infants - 1);
                            }
                          }}
                          disabled={values.passengers.infants <= 0}
                        >
                          <FaMinus />
                        </button>
                        <span className="passenger-value">{values.passengers.infants}</span>
                        <button
                          type="button"
                          className="control-btn"
                          onClick={() => {
                            if (values.passengers.infants < values.passengers.adults) {
                              setFieldValue('passengers.infants', values.passengers.infants + 1);
                            }
                          }}
                          disabled={values.passengers.infants >= values.passengers.adults}
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Class */}
              <div className="form-group">
                <label className="form-label" htmlFor="class">
                  Class
                </label>
                <Field
                  as="select"
                  id="class"
                  name="class"
                  className="form-control"
                >
                  {FLIGHT_CLASSES.map((cls) => (
                    <option key={cls.value} value={cls.value}>
                      {cls.label}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="class" component="div" className="form-error" />
              </div>

              {/* Search Button */}
              <div className="form-group search-button-group">
                <button
                  type="submit"
                  className="btn btn-primary btn-block btn-lg"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="btn-loading">
                      <span className="spinner"></span>
                      Searching...
                    </span>
                  ) : (
                    <>
                      <FaSearch /> Search Flights
                    </>
                  )}
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default FlightSearchForm;
