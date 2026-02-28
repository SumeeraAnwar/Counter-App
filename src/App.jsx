import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
const App = () => {
    const [count, setCount] = useState(0);


    const addition = ()=>{
        setCount(count + 1)
        console.log("add krdo");
    }
    const substraction = ()=>{
        if(count > 0){
            setCount(count-1)

        }else{
            alert("Minus value is invalid.")
        }
        console.log("minus krdo");
        
    }
  return (
<div class="card">
       <h1>Counter App</h1>
        <div class="btn">
            <button onClick={substraction}>-</button>
            <p>{count}</p>
            <button onClick={addition}>+</button>
        </div>

    </div>  
)
};


// export default App;
export default App;
