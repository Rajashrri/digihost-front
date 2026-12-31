import React from 'react'
import HarvexDetails from '../components/portfolio/HarvexDetails'
import Breadcrumb from '../components/common/Breadcrumb'
import PageTitle from '../components/PageTitle'

const Harvex = () => {
  return (
    <div>
       <PageTitle title="Harvex" />
           <Breadcrumb breadcrumb={[
      {breadtitle:"Home", link:"/"},
      {breadtitle:"portfolio", link:"/portfolio" },
      {breadtitle:"Harvex", link:"" },
      ]}/>
        {/* <Breadcrumb breadcrumb={["Home","portfolio","Harvex"]}/> */}
      <HarvexDetails/>
    </div>
  )
}

export default Harvex