
import React, { useState } from "react";
import './../styles/App.css';
import Tooltip from "./Tooltip";

const App = () => {
  const[hover,sethover]=useState(false)
  const[hover1,sethover1]=useState(false)
  
  return (
    <div>
      <div onMouseEnter={()=>sethover(true)} onMouseLeave={()=>sethover(false)}>
        <Tooltip hover={hover} />
        <h1>Hover over me</h1>
        <hr/>
      </div>
      <div onMouseEnter={()=>sethover1(true)} onMouseLeave={()=>sethover1(false)}>
        <Tooltip hover1={hover1} />
        <h1>Hover over me to see another tooltip</h1>
        <hr/>
      </div>
        
    </div>
  )
}

export default App
