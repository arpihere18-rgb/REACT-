
import React, { useState } from 'react'

function Notification() {

  const [show, setShow] = useState(false)

  function handleLogin() {
    setShow(!show)
  }

  return (
    <div>
      <button onClick={handleLogin}>
        Toggle Notification
      </button>

      {show && (
        <h2>Notification aayo haiii!!!</h2>
      )}
    </div>
  )
}

export default Notification
