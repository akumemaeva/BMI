import React from 'react'

function HeightInput({height,setHeight,unit}) {
    const unitLabel = unit === "Metric" ? "cm" : "in";

  return (
    <div>
      <label>Height</label>
      <div>
        <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))}/>
        <span>{unitLabel}</span>
      </div>
    </div>
  )
}

export default HeightInput
