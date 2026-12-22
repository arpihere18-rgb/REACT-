
import React, { useState } from 'react'

function AddFruitArray() {

  const [fruit, setFruit] = useState(
    ["Apple", "Watermelon", "Pineapple", "Avocado", "Orange"]
  )

  const [newFruit, setNewFruit] = useState("")

  function addFruit() {
    if (newFruit.trim() !== "") {
      setFruit([...fruit, newFruit.trim()])
      setNewFruit("")
    }
  }

  return (
    <div>
      <h2>ADD ARRAY</h2>

      <input
        type="text"
        value={newFruit}
        placeholder="Enter a Fruit"
        onChange={(e) => setNewFruit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addFruit()
          }
        }}
      />

      <button onClick={addFruit}>
        Add Fruit
      </button>

      <h3>Fruit List:</h3>

      <ul>
        {fruit.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

    </div>
  )
}

export default AddFruitArray
