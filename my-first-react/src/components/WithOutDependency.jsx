import React, { useEffect, useState } from 'react'

function WithOutDependency() {

  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("counter Render every time");
  })

  return (
    <div>
      <h1>Counter</h1>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}> Increase </button>
    </div>
  )
}

export default WithOutDependency