import React from 'react'
import Rightcard from './Rightcard'

const Righttext = (props) => {
  return (
    <div className='h-full flex overflow-x-autoflex-nowrap gap-10 p-6 w-2/3  py-3 px-3 '>
        {props.users.map((elem,idx)=>{
          return <Rightcard id={idx}img={elem.img} tag={elem.tag}/>
        })}
    </div>
  )
}

export default Righttext