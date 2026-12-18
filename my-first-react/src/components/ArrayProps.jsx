import React from 'react'

function ArrayProps({ skills, subjects, marks }) {
  return (
    <div>
      <h2>Example of array is here</h2>
      <ul>
        {skills.map((skill) =>
          (<li Key={skills}>{skill}</li>))}
      </ul>

      <ul>
        {subjects.map((subject) =>
          (<li Key={subjects}>{subject}</li>))}
      </ul>

      <ul>
        {marks.map((mark) =>
          (<li Key={marks}>{mark}</li>))}
      </ul>

    </div>
  )
}

export default ArrayProps