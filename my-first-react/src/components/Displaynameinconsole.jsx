import React, { useEffect, useState } from 'react'

function Displaynameinconsole() {

  const [name, setNewName] = useState("")

  useEffect(() => {
    console.log({ name });

    document.title = `Name = : ${name}`
  },
    [name])

  return (
    <div>
      <h2>Name here</h2>
      <input type="text"
        value={name}
        placeholder='Enter Your Name'
        onChange={(e) => setNewName(e.target.value)} />

      <button type="submit">Submit</button>
      <h2>Your Name : {name}</h2>



    </div>
  )
}

export default Displaynameinconsole