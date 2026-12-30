import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import AbansDetails from '../components/portfolio/AbansDetails'
import PageTitle from '../components/PageTitle'

const Abans = () => {
  return (
    <div>
      <PageTitle title="Abans" />
              <Breadcrumb breadcrumb={[
      {breadtitle:"Home", link:"/"},
      {breadtitle:"portfolio", link:"/portfolio" },
      {breadtitle:"Abans", link:"" },
      ]}/>
        <AbansDetails/>
    </div>
  )
}

export default Abans