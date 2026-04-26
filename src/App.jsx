import { Routes, Route } from "react-router-dom"


import Header from "./components/shared/Header"
import Footer from "./components/shared/Footer"
import WhatsAppFab from "./components/shared/WhatsAppFab"
import ScrollToTop from "./components/ScrollToTop"


import Hero from "./components/sections/Hero"
import Trust from "./components/sections/Trust"
import Services from "./components/sections/Services"
import Solutions from "./components/sections/Solutions"
import Why from "./components/sections/Why"
import ProjectsSection from "./components/sections/Projects"
import CTA from "./components/sections/CTA"


import ServicesPage from "./pages/Services"
import ProjectsPage from "./pages/Projects"
import ContactPage from "./pages/Contact"
import QuotePage from "./pages/Quote"


function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <Services />
      <Solutions />
      <Why />
      <ProjectsSection />
      <CTA />
    </>
  )
}


function App() {
  return (
    <>
      <ScrollToTop />
      <Header />


      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/quote" element={<QuotePage />} />
      </Routes>


      <Footer />
      <WhatsAppFab />
    </>
  )
}


export default App
