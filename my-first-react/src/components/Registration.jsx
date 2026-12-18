import React, { useState } from 'react'

function Registration() {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [Email, setEmail] = useState("")
  function handleClick(e) {
    e.preventDefault();
    alert(
      "Name : " + name +
      "\nEmail : " + Email +
      "\nAge : " + age
    )
  }
  return (
    <div>
      <h2>Registration Form</h2>

      <h3>Enter Your Name</h3>

      <form onSubmit={handleClick}>

        <input type="text"
          value={name}
          placeholder='Pramod Ghimire'
          onChange={(e) => setName(e.target.value)}
          required />

        <h3>Enter your age</h3>
        <input type="Number"
          value={age}
          placeholder='23'
          onChange={(e) => setAge(e.target.value)}
          required />

        <h3>Enter Your Email</h3>
        <input type="email"
          value={Email}
          placeholder='pramodghimire43564@gmail.com'
          onChange={(e) => setEmail(e.target.value)}
          required />

        <button type='submit'> Submit Form</button>

      </form>
    </div>
  )
}

export default Registration