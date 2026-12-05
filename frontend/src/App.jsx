import './App.css'
import { Routes, Route, useLocation } from 'react-router-dom'
import Welcome from './Welcome'
import Home from './Home'
import Nav from './Nav'
import User from './User'

function App() {
  const { pathname } = useLocation();

  return (
    <>
      {pathname !== '/' && <Nav />}
      <Routes>
        <Route path='/' element={<Welcome />} />
        <Route path='/home' element={<Home />} />
        <Route path='/userdetails' element={<User />} />
      </Routes>
    </>
  )
}

export default App
