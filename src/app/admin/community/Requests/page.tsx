
"use client";

import React from 'react'
import './style.scss'
import { Button } from '../../../../components/atoms'
import logo from '../../../../../public/assets/logo.svg'

const Requests = () => {
  return (
    <div className="homepage-container">
    <h1 className="homepage-title">Welcome to the Requests</h1>
    <p className="homepage-text">This is the main homepage of your application.</p>
    
<Button  
       buttonWidth="200px" 
       buttonHeight="50px" 
       iconWidth={100} 
       iconHeight={100} 
       
    onClick={() => console.log("Button Clicked!")} 
    // leadingIcon={logo} 
    trailingIcon={logo}
>
    {/* Icon Button */}
</Button>
  </div>
  )
}

export default Requests