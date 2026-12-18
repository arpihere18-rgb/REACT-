import React, { useState } from 'react'
import SubmitForm from './SubmitForm';

function LoginStatus() {

  const [isLoggedIn, setIsLoggedIn] = useState(false)

  function handleLogin() {
    setIsLoggedIn(!isLoggedIn);
  }

  if (isLoggedIn) {
    return (
      <div>
        <SubmitForm />
        <h2>You are logged in</h2>
        <button onClick={handleLogin}>Logout</button>
      </div>
    )
  }
  return (
    <div>
      <h2>Logged out</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default LoginStatus