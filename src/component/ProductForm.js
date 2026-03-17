import React, { useState } from 'react';

const ProductForm = (props) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [company,setCompany]=useState('');
  function titlechangeHandler(e) {
    setTitle(e.target.value);
    //  console.log(e.target.value);
  }
  function dateChangeHandler(e) {
    setDate(e.target.value)
    // console.log(e.target.value);
  }
  function companyHandler(e){
    setCompany(e.target.value)
  }
  function submitHandler(event) {
    event.preventDefault();
    // console.log('Title:', title);
    // console.log('Date:', date);
    const data = [{
      newTitle: title,
      newDate: date,
      newCompany:company
    }];
    console.log(data);
      props.Save(data);
    setDate('')
    setTitle('')
    setCompany('');
  
  }

  return (
    <form onSubmit={submitHandler}>
      <div className='bg-zinc-400 p-3 gap-4 flex flex-col mb-3 rounded-lg '>
        <div>
          <label>Product Name : </label>
          <input type='text' name="title" value={title} onChange={titlechangeHandler}></input>
        </div>
        <div>
          <label>Date : </label>
          <input type="date" name="date" value={date} onChange={dateChangeHandler} min="1900-01-01" max={new Date().toISOString().split("T")[0]}></input>
        </div>
        <div>
          <label>Company Name : </label>
          <input type='text'  name='company' value={company} onChange={companyHandler}></input>
        </div>
        <div className=' flex justify-center items-center '>
          <button type="submit" className='bg-red-500 p-2 rounded-lg scale-100 '>Add Product</button>
        </div>
      </div>
    </form>

  )
}

export default ProductForm
