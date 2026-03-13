import React from 'react'

const Date = (props) => {
  return (
    <div>
      <div className='flex flex-col bg-black text-white p-4 rounded-md text-center'>
        <p>{props.item.date}</p>
        <p>{props.item.company}</p>
      </div>
    </div>
  )
}

export default Date
