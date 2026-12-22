import React, { useState } from 'react'


function ObjectState() {

  const [user, setUser] = useState({
    name: "Arpita Sharma",
    age: 21,
    city: "Butwal",
    faculty: "Csit"
  })

  function updateName() {
    setUser({
      ...user,
      name: "Huri Shah"
    })
  }
  return (
    <div>
      <h1> Display The Profile </h1>

      <h2> Name : {user.name}</h2>
      <h2> Age : {user.age}</h2>
      <h2> City : {user.city}</h2>
      <h2> Faculty : {user.faculty}</h2>
      <button onClick={updateName}> Update </button>
    </div>
  )
}

export default ObjectState