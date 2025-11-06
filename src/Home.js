import React, { useState } from 'react'
import css from './css/Home.css'
const Home = () => {

   const[pic,setpic]=useState("https://cdn.mos.cms.futurecdn.net/xzP7ZF523aCN2cd8nQh6Md-970-80.jpg.webp")
    
   function changePic(){
    setpic("https://spoilertown.com/wp-content/uploads/2025/06/captain-america-civil-war-2016.webp");
   }

   function back(){
    setpic("https://cdn.mos.cms.futurecdn.net/xzP7ZF523aCN2cd8nQh6Md-970-80.jpg.webp");
   }
  
  return (
    <div className='home'>
      <img src={pic} alt="HomeImage" className='home-img' onMouseEnter={changePic} onMouseLeave={back}/>
    </div>
  )
}

export default Home