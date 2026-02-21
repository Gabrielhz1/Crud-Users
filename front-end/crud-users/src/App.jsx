import { useState } from 'react'
import Navbar from './components/Navbar'
import Tablelist from './components/Tablelist'



function App() {


  return (
    <div className='p-2'>
      <Navbar/>
      <Tablelist/>
    </div>
  )
}

export default App
