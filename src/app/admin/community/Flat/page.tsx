"use client";

import React from 'react'
import { Button } from '../../../../components/atoms'

import './style.scss'

const Flat = () => {
  return ( 
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome to the Flat</h1>
      <p className="homepage-text">This is the main homepage of your application.</p>
      <Button 
                onClick={() => alert("Button Clicked!")} 
                wrapperClass="primary-button"
            >
                Click Me
            </Button>
    </div>
  )
}

export default Flat