import React from 'react'
import Lefttext from './Lefttext'
import Righttext from './Righttext'
const Pagecontent = (props) => {
  return (
    <div className=' py-1 flex items-center  gap-10 h-[90vh] px-8'>
    <Lefttext />
    <Righttext users={props.users}/>
    </div>
  )
}

export default Pagecontent