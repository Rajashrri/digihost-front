import React from 'react'
import CjDetails from '../components/portfolio/CjDetails'
import Breadcrumb from '../components/common/Breadcrumb'
import PageTitle from '../components/PageTitle'

const Cj = () => {
  return (
    <div>
       <PageTitle title="Combo Jumbo" />
           <Breadcrumb breadcrumb={[
      {breadtitle:"Home", link:"/"},
      {breadtitle:"portfolio", link:"/portfolio" },
      {breadtitle:"Combo Jumbo", link:"" },
      ]}/>
        {/* <Breadcrumb breadcrumb={["Home","portfolio","Akirhs"]}/> */}
      <CjDetails/>
    </div>
  )
}

export default Cj