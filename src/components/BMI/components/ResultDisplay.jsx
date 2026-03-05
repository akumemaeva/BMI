import React from 'react'

function ResultDisplay({bmiResult, bmiCategory, riskMessage}) {
    
  return (
    <div className='result-container'>
      <h2>Your BMI Result</h2>
      <p className='bmi-value'>BMI Value: {bmiResult}</p>
      <p className='bmi-category'>Category: {bmiCategory}</p>
      <h3>Associated Risks</h3>
      <ul className='risk-list'>
        {riskMessage.map((risk, index) => (
            <li key={index}>{risk}</li>
        ))}
      </ul>
    </div>
  )
}

export default ResultDisplay
