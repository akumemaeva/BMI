import React from 'react'

function WeightInput({weight,setWeight,unit}) {
    const unitLabel = unit === "Metric" ? "kg" : "lbs";

  return (
    <div>
      <label>Weight</label>
      <div>
        <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))}/>
        <span>{unitLabel}</span>
      </div>
    </div>
  )
}

export default WeightInput
