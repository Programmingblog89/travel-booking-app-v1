import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaExchangeAlt, FaSearch } from 'react-icons/fa';

const BusSearchForm = ({ onSearch, loading, initialValues }) => {
  const [swapCities, setSwapCities] = useState(false);

  // Popular cities for bus travel
  const popularCities = [
    'Bangalore',
    'Mumbai',
    'Delhi',
    'Hyderabad',
    'Chennai',
    'Pune',
    'Kolkata',
    'Ahmedabad',
    'Jaipur',
    'Surat',
    'Lucknow',
    'Kanpur',
    'Nagpur',
    'Indore',
    'Thane',
    'Bhopal',
    'Visakhapatnam',
    'Patna',
    'Vadodara',
    'Ghaziabad',
    'Ludhiana',
    'Agra',
    'Nashik',
    'Faridabad',
    'Meerut',
    'Rajkot',
    'Varanasi',
    'Srinagar',
    'Aurangabad',
    'Dhanbad',
    'Amritsar',
    'Allahabad',
    'Gwalior',
    'Jabalpur',
    'Coimbatore',
    'Vijayawada',
    'Jodhpur',
    'Madurai',
    'Raipur',
    'Kota'
  ].sort();

  const validationSchema = Yup.object({
    from: Yup.string().required('Departure city is required'),
    to: Yup.string()
      .required('Destination city is required')
      .notOneOf([Yup.ref('from')], 'Destination must be different from departure'),
    date: Yup.date()
      .min(new Date(), 'Date cannot be in the past')
      .required('Travel date is required'),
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

  const getMaxDate = () => {
    const today = new Date();
    const maxDate = new Date(today.setDate(today.getDate() + 60));
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <div className="bus-search-form">
      <Formik
        initialValues={initialValues || {
          from: '',
          to: '',
          date: new Date().toISOString().split('T')[0],
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          onSearch(values);
        }}
        enableReinitialize
      >
        {({ values, setFieldValue }) => (
          <Form className="search-form">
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
                    <option key={city} value={city}>
                      {city}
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
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="to" component="div" className="form-error" />
              </div>

              {/* Date */}
              <div className="form-group">
                <label className="form-label" htmlFor="date">
                  Journey Date
                </label>
                <Field
                  type="date"
                  id="date"
                  name="date"
                  className="form-control"
                  min={getMinDate()}
                  max={getMaxDate()}
                />
                <ErrorMessage name="date" component="div" className="form-error" />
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
                      <FaSearch /> Search Buses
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

export default BusSearchForm;
