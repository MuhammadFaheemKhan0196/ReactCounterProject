import { useState } from 'react'

 

function App() {
 let  [counter, setCounter]  = useState(0)
let addVal= ()=>{
  
  setCounter(val=>val<20?val+1:val)
}

let removeVal= ()=>{
  setCounter(prev=> prev>0?prev-1:0)

}



  return (
    <>
    <h1>project</h1>
   <h2>conter app</h2>
<h2>count: {counter}</h2>
<button onClick={addVal}>Add </button>
<button onClick={removeVal}>Remove</button>
<p>{counter}</p>


    </>
  )
}

export default App
