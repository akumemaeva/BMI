import React from 'react'

function AgeInput({age, setAge}) {
  return (
    <div>
      <label>Age</label>
      <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))}/>
    </div>
  )
}

export default AgeInput
