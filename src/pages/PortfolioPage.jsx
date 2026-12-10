import React from 'react'
import Portfolio from '../components/portfolio/Portfolio'
import PageTitle from '../components/PageTitle'
import Breadcrumb from '../components/common/Breadcrumb'
import { usePortfolioView } from '../components/portfolio/PortfolioContext';

const PortfolioPage = () => {
  const { view } = usePortfolioView();
  
  return (
    <>
      <PageTitle title="Portfolios" />

      {view !== "grid" && (
        <Breadcrumb breadcrumb={[
          { breadtitle: "Home", link: "/" },
          { breadtitle: "portfolio", link: "/portfolio" },
        ]} />
      )}

      <Portfolio />
    </>
 
  )
}

export default PortfolioPage