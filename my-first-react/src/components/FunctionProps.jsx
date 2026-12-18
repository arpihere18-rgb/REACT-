import React from 'react'

function FunctionProps({ handleClick, newClick }) {
  return (
    <div>
      <h2>Function props here</h2>
      <button onClick={handleClick}>

        Click me!

      </button>

      <button onClick={newClick}>
        Show Message
      </button>
    </div>
  )
}

export default FunctionProps