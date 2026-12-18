import React, { useState } from 'react'

function Counter({ }) {

  const [count, setCount] = useState(0);

  <div id="increase">
    function increase() {
      setCount(count + 1)
    }
  </div>
  function decrease() {
    if (count > 0) {

      setCount(count - 1)

    }


  }
  function reset() {
    setCount(0)
  }
  return (
    <div>
      <h2>Counter Meter Here!</h2>

      <h2>Count :{count} </h2>
      <button onClick={decrease}> Decrease </button>

      <button onClick={increase}> Increase</button>

      <button onClick={reset}> Reset</button>

    </div>
  );
}

export default Counter