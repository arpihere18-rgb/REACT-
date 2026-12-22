
import React, { useState } from 'react'

function RegistrationObject() {

  const [user, setUser] = useState({
    name: "",
    age: "",
    Email: "",
    city: "Butwal",
    faculty: "BSC CSIT"
  })

  function handleClick(e) {
    e.preventDefault();

    alert(
      "Name : " + user.name +
      "\nEmail : " + user.Email +
      "\nAge : " + user.age
    )
  }

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleClick}>

        <h3>Enter Your Name</h3>
        <input
          type="text"
          value={user.name}
          placeholder="Arpita Sharma"
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
          required
        />

        <h3>Enter Your Age</h3>
        <input
          type="number"
          value={user.age}
          placeholder="21"
          onChange={(e) =>
            setUser({ ...user, age: e.target.value })
          }
          required
        />

        <h3>Enter Your Email</h3>
        <input
          type="email"
          value={user.Email}
          placeholder="arpita@gmail.com"
          onChange={(e) =>
            setUser({ ...user, Email: e.target.value })
          }
          required
        />

        <h1>Display The Profile</h1>

        <button type="submit">Submit Form</button>

        <div>
          <h2>Name : {user.name}</h2>
          <h2>Age : {user.age}</h2>
          <h2>Email : {user.Email}</h2>
          <h2>City : {user.city}</h2>
          <h2>Faculty : {user.faculty}</h2>
        </div>

      </form>
    </div>
  )
}

export default RegistrationObject
