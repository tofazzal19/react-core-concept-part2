

import Batsman from './Batsman';

import Counter from './counter'; 

import './App.css'

function App() {
  function handleClick(){
    alert('I am Clicked')
  }
  function handleClick2(){
    alert('I am Clicked 2')
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  }

  // const handleClick = () =>{
  //   alert('clicked 3')
  // }

  return (
    <>
      
      <h3>Vite + React</h3>

      <Batsman></Batsman>
      
      <Counter></Counter>
      


      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me</button>
      <button onClick={() => alert('clicked 4')}>Click Me4</button>
      <button onClick={() => handleAdd5(10)}> Add five</button>

     
    </>
  )
}

export default App
