import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Blog from './pages/Blog'
import Faq from './pages/Faq'
import Contact from './pages/Contact'

import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="font-sans text-gray-800">

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/services" element={<Services />} />

        <Route path="/blog" element={<Blog />} />

        <Route path="/faq" element={<Faq />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

      <Footer />

    </div>
  )
}

export default App