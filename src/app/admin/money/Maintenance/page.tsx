'use client';
import React from 'react';
import './style.scss';
import img from '../../../../assets/sample/11 (2).jpg';
import { ImageView } from '../../../../components/atoms/index';

const Maintenance = () => {
  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome to the Maintenance</h1>
      <p className="homepage-text">This is the main homepage of your application.</p>

      <div className="profile-card">
        <ImageView
          src={img}  // ✅ Use the imported image variable
          alt="User Profile"
          imgWidth={300}
          imgHeight={300}
          wrapperClass="profile-image"
        />
        <h3>Minions</h3>
      </div>
    </div>
  );
};

export default Maintenance;
