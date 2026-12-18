import React from 'react'

function ShareNameInput({ name, setName, age, setAge }) {
  return (
    <div>
      <h2>Enter Your Name</h2>
      <h3>suyana giri so prettyyyyyy</h3>
      <input type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder='Enter Name'
        required />

      <input type="text"
        value={age}
        onChange={(event) => setAge(event.target.value)}
        placeholder='Enter age'
        required />


    </div>
  )
}

export default ShareNameInput