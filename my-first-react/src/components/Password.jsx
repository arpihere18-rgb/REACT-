import React, { useState } from 'react'

function Password() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <h1>This is a password example</h1>

      <input type={show ? "text" : "password"}
        placeholder="Enter a password" />
      <button onClick={() => setShow(!show)}>{show ? "Hide Password" : "Show Password"}</button>

    </div>
  )
}

export default Password