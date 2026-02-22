import { useState } from "react";

const Application = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <h5>Count: {count}</h5>
      <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
    </>
  )

}

export default Application;