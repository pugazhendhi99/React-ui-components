'use client';
import './styles.scss';

import React, { useState, ChangeEvent } from 'react';

interface DateTimePickerProps {
  onChangeData: (data: { [key: string]: string } | string) => void;
  name?: string;
  label?: string;
  value?: string | Date;
  startDate?: string;
  endDate?: string;
  error?: string;
  wrapperClass?: string;
  containerWrapperClass?: string;
  required?: boolean;
}

export const DateTimePicker: React.FC<DateTimePickerProps> = ({
  onChangeData,
  name = '',
  label = '',
  value,
  startDate,
  endDate,
  error,
  wrapperClass = '',
  containerWrapperClass = '',
  required = false,
}) => {
  const initialDate = value 
    ? typeof value === 'string' 
      ? new Date(value) 
      : value
    : null;
  
  const [date, setDate] = useState<Date | null>(initialDate);
  const [showPicker, setShowPicker] = useState(false);

  const handleChange = (type: 'date' | 'time', e: ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value.trim();
    let newDate: Date | null = date ? new Date(date) : new Date();

    if (type === 'date') {
      newDate = inputValue ? new Date(inputValue) : null;
    } else if (date) {
      const [hours, minutes] = inputValue.split(':').map(Number);
      newDate.setHours(hours, minutes);
    }

    setDate(newDate);

    const formattedValue = newDate?.toISOString() || '';
    if (name) {
      onChangeData({ [name]: formattedValue });
    } else {
      onChangeData(formattedValue);
    }
  };

  const clearInput = () => {
    setDate(null);
    onChangeData(name ? { [name]: '' } : '');
  };

  const formatDateForInput = (d: Date | null) => {
    if (!d || isNaN(d.getTime())) return '';
    return d.toISOString().split('T')[0];
  };

  const formatTimeForInput = (d: Date | null) => {
    if (!d || isNaN(d.getTime())) return '00:00';
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <div className={`datetime-picker ${containerWrapperClass}`}>
      <div className={`picker-inputs flex ${wrapperClass}`} onClick={() => setShowPicker(!showPicker)}>
        <input
          name={`${name}_date`}
          type="date"
          value={formatDateForInput(date)}
          onChange={(e) => handleChange('date', e)}
          min={startDate}
          max={endDate}
          className={`date-input ${error ? 'error' : ''}`}
          aria-label="Select a date"
        />
        <input
          name={`${name}_time`}
          type="time"
          value={formatTimeForInput(date)}
          onChange={(e) => handleChange('time', e)}
          className={`time-input ${error ? 'error' : ''}`}
          disabled={!date}
          aria-label="Select a time"
        />
        {label && (
          <label htmlFor={`${name}_date`}>
            {label}
            {required && <span className="required">*</span>}
          </label>
        )}
        {date && <button className="clear-button" onClick={clearInput} aria-label="Clear date and time">❌</button>}
      </div>

      {/* {showPicker && (
        <div className="calendar-popup">
          <input
            type="date"
            value={formatDateForInput(date)}
            onChange={(e) => handleChange('date', e)}
            min={startDate}
            max={endDate}
          />
        </div>
      )} */}

      {error && <p className="error-text" aria-live="assertive">{error}</p>}
    </div>
  );
};
