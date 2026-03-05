import React from 'react'

function UnitToggle({unit, setUnit}) {
  return (
    <div className='toggle'>
      <label>
        <input type="radio" value="Metric" checked={unit === "Metric"} 
        onChange={()=> setUnit("Metric")}/> Metric
      </label>
      <label>
        <input type="radio" value="US" checked={unit === "US"} 
        onChange={()=> setUnit("US")}/> US
      </label>
    </div>
  )
}

export default UnitToggle
