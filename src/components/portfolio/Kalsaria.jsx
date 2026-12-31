import React from 'react'
import KalsariaDetails from '../components/portfolio/KalsariaDetails'
import Breadcrumb from '../components/common/Breadcrumb'
import PageTitle from '../components/PageTitle'

const Kalsaria = () => {
  return (
    <div>
       <PageTitle title="Kalsaria" />
             <Breadcrumb breadcrumb={[
      {breadtitle:"Home", link:"/"},
      {breadtitle:"portfolio", link:"/portfolio" },
      {breadtitle:"Kalsaria", link:"" },
      ]}/>
        <KalsariaDetails/>
    </div>
  )
}

export default Kalsaria