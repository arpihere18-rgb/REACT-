import React, { useEffect } from 'react'

function EmptyDependency() {
  useEffect(() => {

    console.log("Welcome to react class")

  }, [])
  return (
    <div>

      <h1>Welcome to 3rd sem of RJU</h1>


    </div>
  )
}

export default EmptyDependency