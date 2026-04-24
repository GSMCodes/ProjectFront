import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Parser from './pages/Parser'
import Playground from './pages/Playground'
import FinalShare from './pages/FinalShare'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Navigate to="/login"/> } />
        <Route path='/login' element={<Login />} />
        <Route path='/signUp' element={<SignUp />} />
        <Route path='/parser' element={<Parser />} />
        <Route path='/playGround' element={<Playground />} />
        <Route path='/final' element={<FinalShare />} />
      </Routes>
    </div>
  )
}

export default App