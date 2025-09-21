import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './pages/Counter'
import { CounterContext } from './context/CounterContext'

export const CounterContext = createContext();

function App() {
  const[count,setCount]=useState(0);
  
  function inc(){
     setCount(count+1);
  }
  function dec(){
     setCount(count-1);
  }
 
  return (
    
    <>
    <CounterContext.Provider value={{count,inc,dec}}></CounterContext.Provider>
      <Counter/>
      <CounterContext.Provider/>
    </>
  )
}

export default App
