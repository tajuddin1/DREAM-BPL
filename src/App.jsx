import { Suspense } from 'react'
import './App.css'

import Navbar from './component/navbar/navbar'
import AvailabelPlyers from './component/AvailabelPlyers/AvailabelPlyers';
import Selected from './component/Selected Plyers/Selected';


const fetchData = async () => {
  const res = await fetch('/plyers.json') ;
  return res.json()
}

function App() {
  const promiseData = fetchData()
  return (
    <>
      <Navbar />
      <Selected></Selected>
      <Suspense fallback={<span className="loading loading-spinner text-error"></span>}>
         <AvailabelPlyers promiseData={promiseData}></AvailabelPlyers>
      </Suspense>

      </>
  )
}

export default App ;
