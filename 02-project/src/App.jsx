import React from 'react'
import Section1 from './Section-1/Section1'
import Section2 from './Section-2/Section2'
const  App  = () => {
  const users=[
    {
     img:"https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
     intro:'',
     tag:"satisfied"

    },
    {
     img:"https://plus.unsplash.com/premium_photo-1682092283520-9fcf8e48f8b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI1fHx3b3JraW5nfGVufDB8fDB8fHww",
     intro:'',
     tag:"underserved"

    },
    {
     img:"https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
     intro:'',
     tag:"underbanked"

    },
  ]
  return (
    <div>
      
      <Section1 users={users} />
<Section2 />
       </div>
  )
}

export default  App 