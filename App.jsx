
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Dishes from './components/Dishes.jsx'
import VideoSection from './components/VideoSection.jsx'
import WhyChooseUs from './components/Home.jsx'
import Menu from './components/Menu.jsx'
import About from './components/About.jsx'
import Contactus from './components/Contactus.jsx'
import Location from './components/Location.jsx'
import { Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Dishes />
            <VideoSection />
            <WhyChooseUs />
          </>
        } />
        <Route path="/menu"     element={<Menu />} />
        <Route path="/about"    element={<About />} />
        <Route path="/contact"  element={<Contactus />} />
        <Route path="/location" element={<Location />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App