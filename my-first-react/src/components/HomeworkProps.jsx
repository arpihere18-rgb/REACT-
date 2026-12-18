
import React from 'react'

function HomeworkProps({ Age, ison, isok, ispass, teacher }) {
  return (
    <div>
      <h2>Example of Array</h2>
      <ul>
        {Age.map((age, index) => (
          <li key={index}>{age}</li>
        ))}
      </ul>

      <h2>Example of Boolean</h2>
      <p>{ison ? 'Yes' : 'No'}</p>
      <p>{isok ? 'Yes' : 'No'}</p>
      <p>{ispass ? 'Yes' : 'No'}</p>

      <h2>Object Props Here!</h2>
      <p>Faculty: {teacher.faculty}</p>
      <p>ID: {teacher.Id}</p>
    </div>
  )
}

export default HomeworkProps
