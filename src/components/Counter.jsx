import { useState } from "react";

function Counter() {

  const [count, setCount] = useState(0);

  return (

    <div style={{textAlign:"center",marginTop:"40px"}}>

      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

    </div>

  );

}

export default Counter;