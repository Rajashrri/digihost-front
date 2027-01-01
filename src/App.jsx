import { useState, useEffect } from 'react'
import './App.css'
import './assets/font/font.css'
import HomePage from './pages/HomePage'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './Layout'
import PortfolioPage from './pages/PortfolioPage'
import SoupHerb from './pages/SoupHerb'
import Blog from './pages/Blog'
import BlogDetailsPage from './pages/BlogDetailsPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import Career from './pages/Career'
import Loma from './pages/Loma'
import Lanova from './pages/Lanova'
import Wefanss from './pages/Wefanss'
import Rbs from './pages/Rbs'
import DrGaikwad from './pages/DrGaikwad'
import Akirhs from './pages/Akirhs'
import CaNair from './pages/CaNair'
import WorldFlair from './pages/WorldFlair'
import VerteacalBlendz from './pages/VerteacalBlendz'
import Error from './pages/Error'
import Thankyou from './pages/Thankyou'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions'
import loader from "./assets/loader.gif"
import LogoPage from './pages/LogoPage'
import SoulScience from './pages/SoulScience'
import Exam101 from './pages/Exam101'
import Cj from './pages/Cj'
import Aarose from './pages/Aarose'
import Abans from './pages/Abans'
import AlraHeaven from './pages/AlraHeaven'
import Bni from './pages/Bni'
import Harvex from './pages/Harvex'
import Kalsaria from './pages/Kalsaria'


function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => setLoading(false), 2000);
    return () => window.clearTimeout(loaderTimer);
  }, []);

  if (loading) {
    return (
      <div className="loader-wrapper">
        <div className="loader">
             <img src={loader} alt="Loading..." />
        </div>
      </div>
    )
  }

  return (
    <>
     <BrowserRouter>
     <ScrollToTop/>

        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            {/* <Route path='/*' element={<PortfolioPage />} /> */}
            <Route path='/blog' element={<Blog />} />
           <Route path="/blog/:slug" element={<BlogDetailsPage />} />
            <Route path='/contact' element={<ContactPage />} />
            <Route path='/about' element={<AboutPage />} />
            <Route path='/career' element={<Career />} />
            <Route path='/our-philosophy' element={<SoulScience />} />


            <Route path='/portfolio' element={<PortfolioPage />} />

            <Route path='/soupherb' element={<SoupHerb />} />
            <Route path='/lanova' element={<Lanova />} />
            <Route path='/loma-dental' element={<Loma />} />
            <Route path='/wefanss' element={<Wefanss />} />
            <Route path='/rekha-bright-still' element={<Rbs />} />
            <Route path='/dr-gaikwad' element={<DrGaikwad />} />
            <Route path='/akirhs' element={<Akirhs />} />
            <Route path='/ca-nair' element={<CaNair />} />
            <Route path='/worldflair' element={<WorldFlair />} />
            <Route path='/verteacal-blendz' element={<VerteacalBlendz />} />
            <Route path='/exam101' element={<Exam101 />} />
            <Route path='/combo-jumbo' element={<Cj />} />
            <Route path='/aarose' element={<Aarose />} />
            <Route path='/abans' element={<Abans />} />
            <Route path='/alra-heaven' element={<AlraHeaven />} />
            <Route path='/bni-suits' element={<Bni />} />
            <Route path='/harvex' element={<Harvex />} />
            <Route path='/kalsaria' element={<Kalsaria />} />



            <Route path='/*' element={<Error />} />
            <Route path='/thank-you' element={<Thankyou />} />
            <Route path='/privacy-policy' element={<PrivacyPolicy />} />
            <Route path='/terms-conditions' element={<TermsConditions />} />
            <Route path='/logo' element={<LogoPage />} />

          </Route>
        </Routes>

      </BrowserRouter>
     
    </>
  )
}


function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    // Start each route at the top. The route animation hook refreshes layout
    // after fonts/images are ready, so no manual browser refresh is needed.
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

export default App
