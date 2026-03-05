import React, {useState} from 'react'
import { calculateBMI, getBMICategory } from './components/BMI/utils/bmiCalculator'
import { bmiMessages } from './components/BMI/data/bmiMessage'
import BMIForm from './components/BMI/components/BMIForm'
import ResultDisplay from './components/BMI/components/ResultDisplay'
import Disclaimer from './components/BMI/components/Disclaimer'


function App() {
  const [age, setAge] = useState(20);
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(60);
  const [unit, setUnit] = useState("Metric");
  const [bmiResult, setBmiResult] = useState(null);
  const [bmiCategory, setBmiCategory] = useState("");
  const [riskMessage, setRiskMessage] = useState([]);
  const [hasCalculated, setHasCalculated] = useState(false);
  const handleCalculate = (e) => {
    e.preventDefault();
    if (age < 2) return;

    const bmi = calculateBMI(height, weight, unit);
    const roundedBMI = Number(bmi.toFixed(2));
    const category = getBMICategory(roundedBMI, age);
    const group = age >= 20 ? "adult" : "child";
    const messageData = bmiMessages[group]?.[category];
 
    setBmiResult(roundedBMI);
    setBmiCategory(bmiMessages[group][category].label);
    setRiskMessage(messageData.risks);
    setHasCalculated(true);
  }

  const handleClear = () => {
    setAge(20);
    setGender("Male");
    setHeight(170);
    setWeight(60);
    setUnit("Metric");
    setBmiResult(null);
    setBmiCategory("");
    setRiskMessage([]);
    setHasCalculated(false)
  }
  console.log("has",hasCalculated);
  
  return (
    <div className='app-container'>
      <div className='bmi-card'>
        <h1 className='title'>BMI Calculataor</h1>
        <BMIForm age={age} setAge={setAge} gender={gender} setGender={setGender} height={height} 
        setHeight={setHeight} weight={weight} setWeight={setWeight} unit={unit} setUnit={setUnit} 
        handleCalculate={handleCalculate} handleClear={handleClear} />

        <ResultDisplay bmiResult={bmiResult} bmiCategory={bmiCategory} riskMessage={riskMessage}/>
      
        <Disclaimer />
      </div>
    </div>
  )
}

export default App
