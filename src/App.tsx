// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home'
// import About from './components/About'
import HUDBackground from './components/HUDBackground'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <div style={{backgroundColor:"red"}}>
    {/* <HUDBackground/> */}
      <Home/>
      {/* <About/> */}
    </div>
  )
}

export default App
