
import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import { PortfolioProvider, usePortfolioView } from './components/portfolio/PortfolioContext'

const LayoutContent = () => {
  const { view } = usePortfolioView();
  const location = useLocation();

  const isPortfolioPage = location.pathname === "/portfolio";

  return (
    <>
      <Header />
      <Outlet />

      {!isPortfolioPage || view !== "grid" ? <Footer /> : null}
    </>
  );
};

const Layout = () => {
  return (
    <PortfolioProvider>
      <LayoutContent />
    </PortfolioProvider>
  );
};

export default Layout;
