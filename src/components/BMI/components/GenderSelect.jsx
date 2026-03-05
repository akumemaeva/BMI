import React from 'react'

function GenderSelect({gender,setGender}) {
  return (
    <div>
      <label>Gender</label>
      <select value={gender} onChange={(e) => setGender(e.target.value)}>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
    </div>
  )
}

export default GenderSelect
