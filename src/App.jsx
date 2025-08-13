import React from 'react'
import Navbar from './Components/Navbar'
import Landing from './Components/Landing'
import Next from './Components/Next'
import Choose from './Components/Choose'


function App() {
  return (
    <div className='w-full h-screen relative'>

      <Navbar/>
      <Landing/>
      <Next/>
      <Choose/>
    
    </div>
  )
}

export default App