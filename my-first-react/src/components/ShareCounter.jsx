import React, { useState } from "react";
import DisplayCounter from "./DisplayCounter";

function ShareCounter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Share Counter</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => { if (count > 0) { setCount(count - 1); } }}>
        Decrease
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
      <DisplayCounter count={count} />
    </div>
  );
}

export default ShareCounter;