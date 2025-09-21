import React from 'react'
import { useState } from 'react'
import Button from '../components/Button'

const MainPage = () => {
    const[color,setColor]=useState("black");
    const[darkTheme,setDarkTheme]=useState(false);
    const [text,setText]=useState("Dark");
    const [textColor,setTextColor]=useState("black");

    function Darktheme(){
        if(darkTheme){
            setColor("black");
            setText("Dark");
            setTextColor("white");
        }else{
            setColor("white");
            setText("Light");
            setTextColor("black");
        }
        setDarkTheme(!darkTheme);
    }

  return (
    <div style={{backgroundColor:color, height:"100vh", width:"100vw", display:"flex", flexDirection:"column" ,alignItems:"center", justifyContent:"center"}}>
      <h1 style={{color:textColor}}>Hello  </h1>
      <p style={{color:textColor}}>This is a main page</p>
      <Button text={text} fn={Darktheme}/>

    </div>
  )
}

export default MainPage

