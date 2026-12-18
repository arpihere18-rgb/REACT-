
import React, { useState } from 'react'

function SubmitForm({ alertClick }) {
  const [name, setName] = useState("")

  function handleClick() {
    event.preventDefault();
    alert("Welcome" + name)
  }

  return (
    <div>
      <h2>Submit Form Example Here!</h2>

      <form onSubmit={handleClick}>
        <input
          type="text"
          placeholder="Name here"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button type="submit">
          SUBMIT HERE
        </button>
      </form>
    </div>
  )
}

export default SubmitForm
