import React, { useEffect, useState } from 'react'


function WithDependency() {

  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log("HIIIIIIII");

    document.title = `Count = : ${count}`
  },
    [count])

  return (
    <div>
      <h2> Count : {count}</h2>

      <button onClick={() => setCount(count + 1)}> Increase </button>
    </div>
  )
}

export default WithDependency