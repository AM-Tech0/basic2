import './App.css';
import Card from './component/Card';
import New from './component/NewProduct';
function App() {
  const data=[{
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
]
  return (
  <div className='flex flex-col justify-center items-center m-4'>
    <New></New>
    <Card product={data}></Card>
  </div>
  );
}

export default App;
