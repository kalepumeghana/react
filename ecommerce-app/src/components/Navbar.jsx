import '../App.css'
import Home from './Home'
import About from './About'
import Contact from './Contact'

import { Link, Routes, Route } from 'react-router-dom'

export default function Navbar() {
  return (
    <>

      <div className='navbar'>
        {/* <a href="">Home</a>
      <a href="">About</a>
      <a href="">Contact</a> */}

        <Link to='/home'>Home Page</Link>
        <Link to='/about'>About me</Link>
        <Link to='/contact'>Contact me</Link>

      </div>
      <Routes>
        <Route path='/home' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </>
  )
}