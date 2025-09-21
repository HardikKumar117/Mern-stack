import React from 'react'
import { useState } from 'react'

import Button from '../components/Button'

const Music = () => {
    const [mood, setMood] =useState('')
    const [music, setMusic] = useState([])

  function loadMusic(){
    
    const songs={
      "happy":["Happy Song 1","Happy Song 2","Happy Song 3"],                 
      "sad":["Sad Song 1","Sad Song 2","Sad Song 3"],                 
      "motivational":["Motivational Song 1","Motivational Song 2","Motivational Song 3"],
      "romantic":["Romantic Song 1","Romantic Song 2","Romantic Song 3"]
       }
    

  }
    
  return (
    <div>
        <h1>What you want  listen today?</h1>
        <div style={{display:"flex" , flexDirection:"row", alignItems:"center", justifyContent:"center", gap:"20px"}}>
           <Button text="Happy" fn={()=>{setMood("happy");loadMusic()}}/>
        <Button text="Sad" fn={()=>{setMood("happy");loadMusic()}}/>
        <Button text="Motivational" fn={()=>{setMood("happy");loadMusic()}}/>
        <Button text="Romantic" fn={()=>{setMood("happy");loadMusic()}}/>
        </div>
       
    </div>
  )
  
}

export default Music
