export function calculateBMI(height, weight, unit) {
    if (unit === "Metric") {
        const heightInMeters = height / 100;
        return weight / (heightInMeters * heightInMeters);
    } else{
        return (703 * weight) / (height * height);
    }
}

export function getBMICategory(bmi, age) {
    if (age >= 20) {
        if (bmi < 18.5) return "underweight";
        if (bmi < 25) return "normal";
        if (bmi < 30) return "overweight";
        return "obese";
    } else{
        if (bmi < 14) return "underweight";
        if (bmi < 22) return "normal";
        if (bmi < 26) return "overweight";
        return "obese";
    }
}