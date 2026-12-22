import React, { useState } from 'react'

function FruitArray() {
  const [fruit, setFruit] = useState(
    ["Apple", "Watermelon", "Pineapple"]
  )
  return (
    <div>

      <h2>Array Demo/ Fruit List </h2>

      <ul>
        {fruit.map((fruits, index) => (
          <li key={index}>{fruits}</li>
        ))}
      </ul>

    </div>
  )
}

export default FruitArray