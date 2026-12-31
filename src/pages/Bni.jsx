import React from 'react'
import BniDetails from '../components/portfolio/BniDetails'
import Breadcrumb from '../components/common/Breadcrumb'
import PageTitle from '../components/PageTitle'

const Bni = () => {
  return (
    <div>
       <PageTitle title="BNI Suits" />
             <Breadcrumb breadcrumb={[
      {breadtitle:"Home", link:"/"},
      {breadtitle:"portfolio", link:"/portfolio" },
      {breadtitle:"BNI Suits", link:"" },
      ]}/>
        <BniDetails/>
    </div>
  )
}

export default Bni