import React, { useState } from 'react'
import Agra from '../assest/agra.png'
import Darjeeling from '../assest/darjeeling.png'
import Goa from '../assest/goa.png'
import Jaipur from '../assest/jaipur.png'
import Jaisalmer from '../assest/jaisalmer.png'
import Kochi from '../assest/kochi.png'
import Varanasi from '../assest/varanasi.png'
const imageMap = { Agra, Darjeeling, Goa, Jaipur, Jaisalmer, Kochi, Varanasi };
const Card = (props) => {
  const IMG = imageMap[props.name]
  const [readmore, setReadmore] = useState(true);
  const des = readmore ? `${props.info.substring(0, 150)}....` : props.info;
  function read() {
    setReadmore(!readmore);
  }

  return (
    <div className='flex flex-col rounded-xl items-center w-[400px] max-h-max m-4 p-4 shadow-[rgba(0,0,0,0.24)_0px_3px_8px]  '>

      <div className=' aspect-square'>
        <img src={IMG} alt={props.name} className=''></img>
      </div>
      <div className='mx-1 my-5 '>
        <div className='font-bold'>
          <h4 className='text-[#1faa59] text-xl '>{props.price}</h4>
          <h4 className='text-2xl'>{props.name}</h4>
        </div>
        <div className=''>
          {des}
          <button className='text-[#12b0e8]' onClick={read}>{readmore ? 'Read More' : "Show Less"}</button>
        </div>
      </div>

      <div>
        <button className='mt-4 px-20 py-2 border border-[#b4161b] rounded-xl text-lg font-bold bg-[#b4161b21] hover:bg-red-700 hover:text-white transition-all duration-200' onClick={() => props.remove(props.id)}>Not Interested</button>
      </div>
    </div>
  )
}

export default Card
