import React from 'react'

function BooleanProps({ isActive, isPass, isAvailable }) {
  return (
    <div>
      <h2>This is an example of boolean props</h2>
      <p>{isActive ? "Yes" : "No"}</p>
      <p>{isPass ? "Yes" : "No"}</p>
      <p>{isAvailable ? "Yes" : "No"}</p>
    </div>
  )
}

export default BooleanProps

