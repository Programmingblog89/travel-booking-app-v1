import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaExchangeAlt, FaSearch } from 'react-icons/fa';
import { TRAIN_CLASSES, TRAIN_QUOTAS } from '@/utils/constants';

const TrainSearchForm = ({ onSearch, loading, initialValues }) => {
  const [swapStations, setSwapStations] = useState(false);

  // Popular train stations
  const popularStations = [
    { code: 'NDLS', name: 'New Delhi' },
    { code: 'BCT', name: 'Mumbai Central' },
    { code: 'MAS', name: 'Chennai Central' },
    { code: 'HWH', name: 'Howrah' },
    { code: 'BLR', name: 'Bangalore' },
    { code: 'HYD', name: 'Hyderabad' },
    { code: 'PUNE', name: 'Pune' },
    { code: 'LKO', name: 'Lucknow' },
    { code: 'JP', name: 'Jaipur' },
    { code: 'ADI', name: 'Ahmedabad' },
  ];

  const validationSchema = Yup.object({
    from: Yup.string().required('Source station is required'),
    to: Yup.string()
      .required('Destination station is required')
      .notOneOf([Yup.ref('from')], 'Destination must be different from source'),
    date: Yup.date()
      .min(new Date(), 'Date cannot be in the past')
      .required('Travel date is required'),
    class: Yup.string().required('Class is required'),
    quota: Yup.string().required('Quota is required'),
  });

  const handleSwap = (values, setFieldValue) => {
    setSwapStations(true);
    const temp = values.from;
    setFieldValue('from', values.to);
    setFieldValue('to', temp);
    setTimeout(() => setSwapStations(false), 300);
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const today = new Date();
    const maxDate = new Date(today.setDate(today.getDate() + 120));
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <div className="train-search-form">
      <Formik
        initialValues={initialValues || {
          from: '',
          to: '',
          date: new Date().toISOString().split('T')[0],
          class: 'all',
          quota: 'general',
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
              {/* From Station */}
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
                  <option value="">Select Source Station</option>
                  {popularStations.map((station) => (
                    <option key={station.code} value={station.name}>
                      {station.name} ({station.code})
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="from" component="div" className="form-error" />
              </div>

              {/* Swap Button */}
              <div className="swap-button-container">
                <button
                  type="button"
                  className={`swap-button ${swapStations ? 'swapping' : ''}`}
                  onClick={() => handleSwap(values, setFieldValue)}
                  disabled={!values.from || !values.to}
                >
                  <FaExchangeAlt />
                </button>
              </div>

              {/* To Station */}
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
                  <option value="">Select Destination Station</option>
                  {popularStations.map((station) => (
                    <option key={station.code} value={station.name}>
                      {station.name} ({station.code})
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
            </div>

            <div className="form-row">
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
                  {TRAIN_CLASSES.map((cls) => (
                    <option key={cls.value} value={cls.value}>
                      {cls.label}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="class" component="div" className="form-error" />
              </div>

              {/* Quota */}
              <div className="form-group">
                <label className="form-label" htmlFor="quota">
                  Quota
                </label>
                <Field
                  as="select"
                  id="quota"
                  name="quota"
                  className="form-control"
                >
                  {TRAIN_QUOTAS.map((quota) => (
                    <option key={quota.value} value={quota.value}>
                      {quota.label}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="quota" component="div" className="form-error" />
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
                      <FaSearch /> Search Trains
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

export default TrainSearchForm;
