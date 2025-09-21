import React from 'react'

const Button = ({text,fn}) => {
  return (
    <button onClick={fn} > Set {text} theme</button>
  )
}

export default Button
