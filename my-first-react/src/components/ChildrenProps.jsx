import React from 'react'

function ChildrenProps({ children }) {
  return (
    <div>

      <h2>
        Children Props Here!
      </h2>
      <div>
        {children}
      </div>

    </div>
  )
}

export default ChildrenProps