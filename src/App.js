import './App.css';
import Card from './component/Card';
import New from './component/NewProduct';
import { useState } from 'react';

function App() {
  const [data, setData] = useState([{
    name:"Kurkure",
    date:"1999",
    company:"PepsiCo"

  },
{
    name:"Lays",
    date:"1932",
    company:"PepsiCo"

  },
{
    name:"Bhujia",
    date:"1937",
    company:"Haldiram's"

  },
{
    name:"Dairy Milk",
    date:"1905",
    company:"Cadbury"

  }
]);

function onSaveProduct(newProductData){
    console.log("i am inside App.js");
    console.log(newProductData);
    
    // Add the new product to the existing data
    const newProduct = {
      name: newProductData[0].newTitle,
      date: newProductData[0].newDate,
      company: newProductData[0].newCompany // You can modify this or add a company field to the form
    };
    
    setData(prevData => [...prevData, newProduct]);
}
  return (
  <div className='flex flex-col justify-center items-center m-4'>
    <New onSave={onSaveProduct}></New>
    <Card product={data}></Card>
  </div>
  );
}

export default App;
