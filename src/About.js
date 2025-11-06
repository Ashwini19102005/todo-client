import React from 'react'
import { useState } from 'react';
import css from './css/About.css';
const About = () => {
  const[count,setcount]=React.useState(0);
  function inc(){
    setcount(count+1);
  }

  return (
    <div className='about'>
       <span className='container'>
        <h1>{count}</h1>
        <button onClick={inc}> count </button>
       </span>
       
    </div>
  )
}

export default About