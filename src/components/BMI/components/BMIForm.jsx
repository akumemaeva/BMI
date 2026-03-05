import React from 'react'
import UnitToggle from './UnitToggle'
import AgeInput from './AgeInput'
import GenderSelect from './GenderSelect'
import HeightInput from './HeightInput'
import WeightInput from './WeightInput'
import { div } from 'motion/react-client'

function BMIForm({age, setAge, gender, setGender, height, setHeight, weight,setWeight, unit, setUnit, handleCalculate, handleClear}) {
  return (
    <div>
      <UnitToggle unit={unit} setUnit={setUnit}/>
    <div className='form-row'>
      <div className='form-group'>
        <AgeInput age={age} setAge={setAge}/>
      </div>
      <div className='form-group'>
      <GenderSelect gender={gender} setGender={setGender}/>
      </div>
      </div>
    <div className='form-row'>
      <div className='form-group'>
      <HeightInput height={height} setHeight={setHeight} unit={unit}/>
      </div>
      <div className='form-group'>
      <WeightInput weight={weight} setWeight={setWeight} unit={unit}/>
      </div>
    </div>
      <div className="button-group">
      <button className='calculate-btn' onClick={handleCalculate}>Calculate</button>
      <button className='clear-btn' onClick={handleClear}>Clear</button>
      </div>
    </div>
  )
}

export default BMIForm
