import React from 'react'
import { useContext } from 'react'
import { CounterContext } from './App'
import Input from '../Components/Input'
import Button from '../Components/Button'
import { CounterContext } from '../context/CounterContext'

const Counter = () => {
    const[count,inc,dec]=useContext(CounterContext);
  return (
    <div>
      <Input/>
      <Button text="+" fn={inc}/>
        <Button text="-" fn={dec}/>
    </div>
  )
}

export default Counter
