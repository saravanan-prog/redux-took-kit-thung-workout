import { useCallback, useMemo, useState } from "react"
import Display from "./Display"
import useSanthosh from "../../customHooks/useApicall"

function Counter(){

    const [count,setCount] = useState(5)
    const [mulcount,mulCount] = useState(10)

    const calculation = useMemo(()=>  expensiveCalucation(count),[count,mulcount])

    

    return <div>
        <h1> Counter Component </h1>
          <p> Count : {count}</p>  
          <button onClick = {()=>setCount(count + 1)}> Add Count </button>
          <button onClick = {()=>mulCount(mulcount*5)}> Click me</button>
          <p> Calculation : {calculation}</p>
         
    </div>
}

const expensiveCalucation = (count) => {
   
    return count * 2
}

export default Counter