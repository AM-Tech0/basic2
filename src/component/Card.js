import React from 'react'
import Item from './Item';
const Card = (props) => {
  return (
    <div className='flex flex-col justify-center items-center bg-zinc-500 w-[50%] gap-4 p-4 rounded-lg'>
      <Item item={props.product[0]}></Item>
      <Item item={props.product[1]}></Item>
      <Item item={props.product[2]}></Item>
      <Item item={props.product[3]}></Item>
    </div>
  )
}

export default Card
