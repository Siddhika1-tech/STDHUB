import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Studentlist from './studentlist'
import Studentdetails from './studentdetails'

export default function App() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-blue-600 mb-4 text-center pt-15 ">
      🎓 STUDENT PROFILE HUB
      </h1>
      <h3 className="text-grey-400 text-center pb-3.5">Click On A Profile To See More Details.</h3>
      <Routes>
        <Route path="/" element={<Studentlist/>} />
        <Route path="/student/:id" element={<Studentdetails/>} />
      </Routes>
    </div>
  )
}
