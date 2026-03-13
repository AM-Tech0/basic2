import React from 'react'

const ProductForm = () => {
  return (
    <div>
      <div>
        <label>Title</label>
        <input type='text'></input>
      </div>
      <div>
        <label>Date</label>
        <input type="date"></input>
      </div>
      <div>
        <button type="submit">Add Product</button>
      </div>
    </div>
  )
}

export default ProductForm
