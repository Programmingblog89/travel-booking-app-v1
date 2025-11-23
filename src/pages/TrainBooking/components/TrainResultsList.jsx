import React from 'react';
import { FaTrain, FaClock, FaArrowRight, FaCalendarCheck } from 'react-icons/fa';
import { formatCurrency } from '@/utils/helpers';

const TrainResultsList = ({ trains, onSelectTrain }) => {
  const getStatusBadge = (status) => {
    const badges = {
      available: { class: 'status-available', text: 'Available' },
      tatkal: { class: 'status-tatkal', text: 'Tatkal' },
      waitlist: { class: 'status-waitlist', text: 'WL' },
      rac: { class: 'status-rac', text: 'RAC' },
    };
    return badges[status] || badges.available;
  };

  return (
    <div className="train-results-list">
      {trains.map((train) => (
        <div key={train.id} className="train-card">
          {/* Train Header */}
          <div className="train-header">
            <div className="train-info">
              <div className="train-icon">
                <FaTrain />
              </div>
              <div className="train-details">
                <h3 className="train-name">{train.trainName}</h3>
                <p className="train-number">#{train.trainNumber}</p>
              </div>
            </div>
            <div className="train-days">
              <span className="days-label">Runs on:</span>
              <div className="days-list">
                {train.runningDays.map((day) => (
                  <span key={day} className="day-badge">
                    {day}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Train Route */}
          <div className="train-route">
            <div className="route-station">
              <div className="station-time">{train.from.time}</div>
              <div className="station-name">{train.from.station}</div>
              <div className="station-code">{train.from.code}</div>
            </div>

            <div className="route-separator">
              <div className="route-duration">
                <FaClock className="duration-icon" />
                <span>{train.duration}</span>
              </div>
              <div className="route-line">
                <FaArrowRight />
              </div>
            </div>

            <div className="route-station">
              <div className="station-time">{train.to.time}</div>
              <div className="station-name">{train.to.station}</div>
              <div className="station-code">{train.to.code}</div>
            </div>
          </div>

          {/* Available Classes */}
          <div className="train-classes">
            <h4 className="classes-title">Available Classes</h4>
            <div className="classes-grid">
              {Object.entries(train.classes).map(([classCode, classData]) => {
                const badge = getStatusBadge(classData.status);
                return (
                  <div key={classCode} className="class-card">
                    <div className="class-header">
                      <span className="class-code">{classCode}</span>
                      <span className={`status-badge ${badge.class}`}>
                        {badge.text}
                      </span>
                    </div>
                    <div className="class-details">
                      <div className="available-seats">
                        <span className="seats-label">Available:</span>
                        <span className="seats-count">{classData.available}</span>
                      </div>
                      <div className="class-fare">
                        {formatCurrency(classData.fare)}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm btn-block"
                      onClick={() => onSelectTrain(train, classCode)}
                      disabled={classData.status === 'waitlist'}
                    >
                      {classData.status === 'waitlist' ? 'Full' : 'Book Now'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrainResultsList;
