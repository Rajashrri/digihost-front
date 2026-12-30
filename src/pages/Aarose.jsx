import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import AaroseDetails from '../components/portfolio/AaroseDetails'
import PageTitle from '../components/PageTitle'

const Aarose = () => {
  return (
    <div>
      <PageTitle title="Aarose" />
              <Breadcrumb breadcrumb={[
      {breadtitle:"Home", link:"/"},
      {breadtitle:"portfolio", link:"/portfolio" },
      {breadtitle:"Aarose", link:"" },
      ]}/>
        <AaroseDetails/>
    </div>
  )
}

export default Aarose