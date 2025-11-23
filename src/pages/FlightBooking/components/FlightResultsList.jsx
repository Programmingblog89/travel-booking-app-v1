import React from 'react';
import { 
  FaPlane, 
  FaClock, 
  FaSuitcase, 
  FaCircle,
  FaArrowRight 
} from 'react-icons/fa';
import { formatCurrency, capitalize } from '@/utils/helpers';

const FlightResultsList = ({ flights, onSelectFlight, tripType }) => {
  const getStopsText = (stops) => {
    if (stops === 0) return 'Non-stop';
    if (stops === 1) return '1 Stop';
    return `${stops} Stops`;
  };

  const getClassLabel = (classKey) => {
    const labels = {
      economy: 'Economy',
      premium_economy: 'Premium Economy',
      business: 'Business',
      first: 'First Class'
    };
    return labels[classKey] || capitalize(classKey);
  };

  return (
    <div className="flight-results-list">
      {flights.map((flight) => (
        <div key={flight.id} className="flight-card">
          {/* Flight Header */}
          <div className="flight-header">
            <div className="airline-info">
              <span className="airline-logo">{flight.logo}</span>
              <div className="airline-details">
                <h3 className="airline-name">{flight.airline}</h3>
                <p className="flight-number">{flight.flightNumber}</p>
                <p className="aircraft-type">{flight.aircraft}</p>
              </div>
            </div>
            <div className="stops-badge">
              <FaCircle className={`stops-icon ${flight.stops === 0 ? 'nonstop' : ''}`} />
              <span>{getStopsText(flight.stops)}</span>
            </div>
          </div>

          {/* Flight Route */}
          <div className="flight-route">
            <div className="route-point">
              <div className="route-time">{flight.from.time}</div>
              <div className="route-city">{flight.from.city}</div>
              <div className="route-airport">{flight.from.airport}</div>
              <div className="route-code">{flight.from.code}</div>
            </div>

            <div className="route-middle">
              <div className="route-duration">
                <FaClock />
                <span>{flight.duration}</span>
              </div>
              <div className="route-line">
                <div className="line"></div>
                <FaPlane className="plane-icon" />
                <div className="line"></div>
              </div>
            </div>

            <div className="route-point">
              <div className="route-time">{flight.to.time}</div>
              <div className="route-city">{flight.to.city}</div>
              <div className="route-airport">{flight.to.airport}</div>
              <div className="route-code">{flight.to.code}</div>
            </div>
          </div>

          {/* Available Classes */}
          <div className="flight-classes">
            <h4 className="classes-title">Available Classes & Fares</h4>
            <div className="classes-grid">
              {Object.entries(flight.classes).map(([classKey, classData]) => (
                <div key={classKey} className="class-card">
                  <div className="class-header">
                    <span className="class-name">{getClassLabel(classKey)}</span>
                    <span className={`cancellation-badge ${classData.cancellation.toLowerCase().replace(' ', '-')}`}>
                      {classData.cancellation}
                    </span>
                  </div>
                  
                  <div className="class-details">
                    <div className="class-info-item">
                      <FaSuitcase className="info-icon" />
                      <span>{classData.baggage} Baggage</span>
                    </div>
                    <div className="class-info-item">
                      <span className="seats-available">
                        {classData.available} seats available
                      </span>
                    </div>
                  </div>

                  <div className="class-footer">
                    <div className="class-fare">
                      <span className="fare-label">Starting from</span>
                      <span className="fare-amount">{formatCurrency(classData.fare)}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onSelectFlight(flight, classKey)}
                    >
                      {tripType === 'roundTrip' ? 'Select' : 'Book Now'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Flight Tags */}
          <div className="flight-tags">
            {flight.stops === 0 && (
              <span className="flight-tag nonstop">⚡ Non-stop</span>
            )}
            {classData => classData.cancellation === 'Refundable' && (
              <span className="flight-tag refundable">✓ Refundable</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FlightResultsList;
