"use client"
import React, { useState } from 'react';
import { DateTimePicker } from '../../../../components/atoms';
import './style.scss';

const Polls = () => {
  const [meetingTime, setMeetingTime] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<{ meetingTime?: string }>({});

  const handleDateChange = (data: { [key: string]: string } | string) => {
    if (typeof data === 'string') {
      setMeetingTime(data);
    } else {
      setMeetingTime(data.meetingTime);
    }
  };

  const handleSubmit = () => {
    if (!meetingTime) {
      setFormErrors({ meetingTime: 'Meeting time is required' });
      return;
    }
    console.log('Meeting Scheduled at:', meetingTime);
    setFormErrors({});
  };

  return (
    <div className="meeting-container">
      <h1 className="meeting-title">Schedule a Meeting</h1>
      <p className="meeting-description">Set up a meeting with your team easily.</p>

      <div className="meeting-card">
        <h2 className="card-title">Select Meeting Time</h2>

        <div className="form-group">
          {/* <label className="form-label">Meeting Date & Time</label> */}
          <DateTimePicker
            name="meetingTime"
            label="Meeting Time"
            onChangeData={handleDateChange}
            startDate="2023-01-01"
            endDate="2025-12-31"
            error={formErrors.meetingTime}
            required
          />
        </div>

        {formErrors.meetingTime && <p className="error-text">{formErrors.meetingTime}</p>}

        <button className="schedule-btn" onClick={handleSubmit}>
          Schedule Meeting
        </button>
      </div>
    </div>
  );
};

export default Polls;