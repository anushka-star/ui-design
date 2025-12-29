import React from 'react'
import Navigation from './Navigation'
import Pagecontent from './Pagecontent'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full'>
    <Navigation />
    <Pagecontent users={props.users}/>
      </div>
  )
}

export default Section1