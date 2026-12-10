import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import useGsapAos from './components/hooks/useGsapAos'
import Header from './components/Header'
import Footer from './components/Footer'

const Layout = () => {
  const location = useLocation();
  useGsapAos(location.pathname);

  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default Layout