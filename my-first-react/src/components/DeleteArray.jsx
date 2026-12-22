
import React, { useState } from 'react'

function DeleteArray() {
  const [fruits, setFruits] = useState(["Apple", "Banana", "Guava"])
  const [newFruit, setNewFruit] = useState("")

  function deleteFruits(indexToDelete) {
    const updatedFruits = fruits.filter(
      (fruit, index) => index !== indexToDelete
    )

    setFruits(updatedFruits)
  }

  function addFruit() {
    if (newFruit.trim() === "") return

    setFruits([...fruits, newFruit])
    setNewFruit("")
  }

  return (
    <div>
      <h1>Delete Array</h1>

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

      <button onClick={addFruit} > Add </button>

      {fruits.map((fruit, index) => (
        <li key={index}>
          {fruit}
          <button onClick={() => deleteFruits(index)}>
            Delete
          </button>
        </li>
      ))}

    </div>
  )
}

export default DeleteArray
