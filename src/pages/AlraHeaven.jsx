import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import AlraHeavenDetails from '../components/portfolio/AlraHeavenDetails'
import PageTitle from '../components/PageTitle'

const AlraHeaven = () => {
  return (
    <div>
      <PageTitle title="Alra Heaven" />
              <Breadcrumb breadcrumb={[
      {breadtitle:"Home", link:"/"},
      {breadtitle:"portfolio", link:"/portfolio" },
      {breadtitle:"Alra Heaven", link:"" },
      ]}/>
        <AlraHeavenDetails/>
    </div>
  )
}

export default AlraHeaven