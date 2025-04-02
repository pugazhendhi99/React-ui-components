'use client';
import React from 'react';
import './style.scss';
import logo from '../../../../../public/logo.svg'
import { ImageView } from '../../../../components/atoms/index';

const Maintenance = () => {
  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome to the Maintenance</h1>
      <p className="homepage-text">This is the main homepage of your application.</p>

      <div className="profile-card">
        <ImageView
          src={logo}  // ✅ Use the imported image variable
          alt="User Profile"
          imgWidth={100}
          imgHeight={100}
          wrapperClass="profile-image"
        />
        <h3>CODEDTX</h3>
      </div>
    </div>
  );
};

export default Maintenance;
