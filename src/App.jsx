import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let [counter, vidhiCounter] = useState(0)
  const addvalue = () => {
    // counter = counter+1
   if (counter<108) {
     vidhiCounter(counter + 1)
   }
  }
  const remove = () => {

    if (counter >0) {

      vidhiCounter(counter - 1)
    }
  }
  return (
    <>
      <h1>chai aur code</h1>
      <h2>counter value: {counter}</h2>

      <button onClick={addvalue}>add value:{counter}</button>

      <br />
      <button onClick={remove}>remove value{counter}</button>
      <p>footer:{counter}</p>
    </>
  )

}

export default App
