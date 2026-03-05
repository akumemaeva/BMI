import { label } from "motion/react-client";

export const bmiMessages = {
    adult: {
        underweight: {
            label: "Underweight",
            risks: ["Malnutrition", "Weakened Immune System"],
        },
         normal: {
            label: "Normal weight",
            risks: ["Low health risk"],
        },
         overweight: {
            label: "Overrweight",
            risks: ["High Blood Pressure", "Heart Disease"],
        },
         obese: {
            label: "Obese",
            risks: ["Diabetes", "Stroke"],
        },
    },
    child: {
        underweight: {
            label: "Underweight (Child)",
            risks: ["Delayed Growth", "Nutritional Deficiency"],
        },
         normal: {
            label: "Normal weight (Child)",
            risks: ["Low health risk"],
        },
         overweight: {
            label: "Overrweight (Child)",
            risks: ["Risk of Obesity in Adulthood"],
        },
         obese: {
            label: "Obese (Child)",
            risks: ["Type 2 Diabetes risk", "Joint Problems"],
        },
    }

}