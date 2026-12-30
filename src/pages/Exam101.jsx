import React from 'react'
import Exam101Details from '../components/portfolio/Exam101Details'
import Breadcrumb from '../components/common/Breadcrumb'
import PageTitle from '../components/PageTitle'

const Exam101 = () => {
  return (
    <div>
       <PageTitle title="Exam101" />
           <Breadcrumb breadcrumb={[
      {breadtitle:"Home", link:"/"},
      {breadtitle:"portfolio", link:"/portfolio" },
      {breadtitle:"Exam101", link:"" },
      ]}/>
        {/* <Breadcrumb breadcrumb={["Home","portfolio","Akirhs"]}/> */}
      <Exam101Details/>
    </div>
  )
}

export default Exam101