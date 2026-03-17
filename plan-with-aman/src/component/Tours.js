import React from 'react'
import Card from './Card';
const Tours = (props) => {
  return (
    <div className='flex flex-col justify-center items-center'>
          <h1 className="text-5xl font-bold border-blue-600 border-[7px] border-dashed rounded-2xl px-[5vw] py-[1vh] m-[6vh]">
                 Plan With Aman
               </h1>

          <div className='flex items-center justify-center flex-wrap w-max-[1300px]'>
             {props.data.map((item)=>{return <Card {...item} remove={props.remove}></Card>})}</div>     
       
      
    </div>
  )
}

export default Tours;
