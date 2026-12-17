import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Header from './components/Header'
import NotificationBanner from './components/NotificationBanner'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTopOnRoute from './components/ScrollToTopOnRoute'
import Breadcrumb from './components/Breadcrumb'
import Chatbot from './components/Chatbot'
import YeStemPopup from './components/YeStemPopup'
import CallButton from './components/CallButton'
import SEO from './components/SEO'
import Homepage from './pages/Homepage'
import AboutUs from './pages/AboutUs'
import Services from './pages/Services'
import ContactUs from './pages/ContactUs'
import Eligibility from './pages/Eligibility'
import './App.css'

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <SEO />
      <ScrollToTopOnRoute />
      <ScrollProgress />
      <div className="App">
        <NotificationBanner />
        <Header />
        <Breadcrumb />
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
        <YeStemPopup />
        <CallButton />
        <Analytics />
      </div>
    </Router>
  )
}

export default App
