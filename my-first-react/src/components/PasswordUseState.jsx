import React, { useState } from 'react'

function PasswordUseState() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <h1>This is a password example</h1>

      <input type={show ? "text" : "password"}
        placeholder="Enter a password" />
      <button> onClick={() => setShow(!show)}</button>
      {show ? "Hide Password" : "Show Password"}
    </div>
  )
}

export default PasswordUseState