import React from 'react'
import Home from './Home';
import Contact from './Contact';
import About from './About';
import Header from './Header';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
const App = () => {
  return (
    <div>
      <Router>
        <div>
        <Header />
        </div>
        <Routes>
          <Route  path='/' element={<Home />} />
          <Route  path='/contact' element={<Contact />} />
          <Route  path='/about' element={<About />} />
        </Routes>
        </Router>
    </div>

  )
}

export default App 