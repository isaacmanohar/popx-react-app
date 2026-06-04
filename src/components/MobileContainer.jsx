import React, { useState, useEffect } from 'react';
import './MobileContainer.css';

const MobileContainer = ({ children }) => {
  const [time, setTime] = useState('9:41');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours() % 12 || 12; // 12-hour format
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    };

    updateTime();
    // Update every minute (aligning to the minute boundary)
    const intervalId = setInterval(updateTime, 60000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="mobile-wrapper">
      <div className="mobile-screen">
        <div className="mobile-status-bar">
          <span className="time">{time}</span>
          <div className="icons">
            <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
              <path d="M2 3h1v5H2zm3-2h1v7H5zm3-1h1v8H8zm3 2h1v6h-1zm3 1h1v5h-1z"/>
            </svg>
            <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
              <path d="M0 2.5a.5.5 0 0 1 .5-.5h14a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5H.5a.5.5 0 0 1-.5-.5v-6z"/>
              <path d="M1 3h11v4H1z"/>
            </svg>
          </div>
        </div>
        <div className="mobile-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MobileContainer;
