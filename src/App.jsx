import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollToTopOnRoute from './components/ScrollToTopOnRoute'
import Chatbot from './components/Chatbot'
import Homepage from './pages/Homepage'
import AboutUs from './pages/AboutUs'
import Services from './pages/Services'
import ContactUs from './pages/ContactUs'
import Eligibility from './pages/Eligibility'
import './App.css'

function App() {
  return (
    <Router>
      <ScrollToTopOnRoute />
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>

            
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/eligibility" element={<Eligibility />} />
          </Routes>
        </main>
        <Footer />
        <ScrollToTop />
        <Chatbot />
      </div>
    </Router>
  )
}

export default App
