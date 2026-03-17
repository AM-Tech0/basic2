import React from 'react';
import data from './data'
import Tours from './component/Tours'
import { useState } from 'react';
function App() {
  const [tours,setTours]=useState(data);
   function removeTour(id){
        const newTours=tours.filter(item=>item.id!==id);
        setTours(newTours);
    }
    if(tours.length===0){
      return(
        <div className='flex flex-col items-center justify-center h-[100vh] gap-3'>
          <h2 className='font-bold text-4xl'>No Tours Left</h2>
          <button className='mt-4 px-20 py-2 border border-[#b4161b] rounded-xl text-lg font-bold bg-[#b4161b21] hover:bg-red-700 hover:text-white transition-all duration-200' onClick={()=>setTours(data)}>
            Refresh
          </button>
        </div>
      )
    }
  return (
    <div className="">
     
       <Tours data={tours} remove={removeTour}></Tours>
     </div>
  );
}

export default App;
