import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChoroplethMap from './components/ChoroplethMap.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ChoroplethMap />
    </>
  )
}

export default App
