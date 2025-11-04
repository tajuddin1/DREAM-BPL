import { Suspense } from 'react'
import './App.css'

import Navbar from './component/navbar/navbar'
import AvailabelPlyers from './component/AvailabelPlyers/AvailabelPlyers';


const fetchData = async () => {
  const res = await fetch('/plyers.json') ;
  return res.json()
}

function App() {
  const promiseData = fetchData()
  return (
    <>
      <Navbar />
      <Suspense>
       
      </Suspense>
      <Suspense fallback={<span className="loading loading-spinner text-error"></span>}>
         <AvailabelPlyers promiseData={promiseData}></AvailabelPlyers>
      </Suspense>

      </>
  )
}

export default App
