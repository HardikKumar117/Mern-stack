import React from 'react'
import { useContext } from 'react'
// import { CounterContext } from '../context/CounterContext'

const Input = () => {
    const { count, inc, dec } = useContext(CounterContext)
  return (
    <div>
      <h1>count</h1>
    </div>
  )
}

export default Input
