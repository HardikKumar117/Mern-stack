import React, { useContext } from 'react'
import { useState } from 'react'

const Button = ({text,fn}) => {
      
  return (
   <button onClick={fn}>{text}</button>
  )
}

export default Button
