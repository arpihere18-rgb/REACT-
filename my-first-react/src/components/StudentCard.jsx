import React from 'react'

function StudentCard(props) {
  return (
    <div>
      <h1>Students info below</h1>
      <p>Student name:{props.name}</p>
      <p>age:{props.age}</p>
      <p>Course:{props.course}</p>
    </div>
  )
}

export default StudentCard