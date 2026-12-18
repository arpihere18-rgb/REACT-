import React from 'react'

function ObjectProps({ student, employee }) {
  return (
    <div>
      <h2>Object props here!</h2>

      <h3>student</h3>
      <p>name:{student.name}</p>
      <p>age:{student.age}</p>

      <h3>Employee info here</h3>

      <p>Name:{employee.Name}</p>
      <p>ID:{employee.ID}</p>
      <p>salary:{employee.salary}</p>

    </div>
  )
}



export default ObjectProps