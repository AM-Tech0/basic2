import React,{useState} from 'react'
import Date from './Date'
const Item= (props) => {
    // why const in usestate
    const [title,settitle]=useState(props.item.name);
    // const title=props.item.name; 
    function change(){
    alert(`${props.item.name} added to cart.`)
    settitle(props.item.name);
    

    }
  return (
    <div className='flex justify-between items-center bg-amber-200 w-[90%] p-4 rounded-lg'>
      <Date item={props.item}></Date>
      <p className='font-bold text-xl naam'>{title}</p>
      <button className='bg-slate-600 text-white p-3 rounded-lg' onClick={change}>Add to Cart</button>
    </div>
  )
}

export default Item;
