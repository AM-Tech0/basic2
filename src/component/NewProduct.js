import React from 'react'
import Product from './ProductForm';
const NewProduct = (props) => {
  function saveProduct(pro){
    console.log("i am inside new product")
      console.log(pro);
      props.onSave(pro);
  }
  return (
    <div>
      <Product Save={saveProduct}></Product>
    </div>
  )
}

export default NewProduct;
