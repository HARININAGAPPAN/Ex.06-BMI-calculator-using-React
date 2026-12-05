

# Ex.06 - BMI Calculator Using React

## Aim
To develop a responsive and interactive Body Mass Index (BMI)
Calculator using React that allows users to enter their height
and weight, calculate their BMI, and identify their health category.

## Problem Statement
To create a BMI Calculator using React.js with an interactive
user interface. The application accepts height in centimetres
and weight in kilograms, calculates BMI, and displays the
corresponding health category.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- React.js
- Vite

## Features
- User-friendly interface
- Height input in centimetres
- Weight input in kilograms
- Automatic BMI calculation
- Displays BMI value
- Identifies health categories
- Reset button to clear the inputs
- Responsive design for mobile and desktop

## Formula
BMI = Weight (kg) / Height (m)²

## Algorithm
1. Start the application.
2. Enter height in centimetres.
3. Enter weight in kilograms.
4. Convert height from centimetres to metres.
5. Calculate BMI using the formula.
6. Compare the BMI value with standard BMI ranges.
7. Display the BMI result and health category.
8. Click Reset to clear the input fields.
9. Stop.

## BMI Categories

| BMI Range | Health Category |
|---|---|
| Below 18.5 | Underweight |
| 18.5 - 24.9 | Normal Weight |
| 25 - 29.9 | Overweight |
| 30 and above | Obese |

## Sample Output

Height: 170 cm

Weight: 65 kg

BMI: 22.49

Category: Normal Weight

## Working Principle
The application uses React useState() to manage height,
weight, BMI result, category, and error messages.

When the Calculate BMI button is clicked, the application
converts the height into metres and calculates BMI.
Based on the calculated value, the corresponding health
category is displayed dynamically.

The Reset button clears all values and restores the
initial state.

## How to Run the Project

1. Clone the GitHub repository.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install dependencies:

   npm install

5. Start the development server:

   npm run dev

6. Open the localhost URL in your browser.
## Program :

App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.app {
  min-height: 100vh;
  background: linear-gradient(135deg, #141e30, #243b55);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 15px;
  font-family: Arial, sans-serif;
}

.calculator {
  width: 100%;
  max-width: 440px;
  background: #ffffff;
  padding: 35px;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.icon {
  font-size: 45px;
  margin-bottom: 10px;
}

.header h1 {
  color: #243b55;
  font-size: 30px;
  margin-bottom: 10px;
}

.header p {
  color: #777;
  font-size: 14px;
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  font-weight: bold;
  color: #333;
  margin-bottom: 9px;
}

.input-group input {
  width: 100%;
  padding: 14px;
  border: 1px solid #ccc;
  border-radius: 9px;
  font-size: 16px;
  outline: none;
  transition: 0.3s;
}

.input-group input:focus {
  border-color: #4568dc;
  box-shadow: 0 0 5px rgba(69, 104, 220, 0.3);
}

button {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 9px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.calculate-btn {
  background: linear-gradient(135deg, #4568dc, #b06ab3);
  color: white;
  margin-bottom: 12px;
}

.calculate-btn:hover {
  transform: translateY(-2px);
  opacity: 0.9;
}

.reset-btn {
  background: #e9edf5;
  color: #243b55;
}

.reset-btn:hover {
  background: #d5ddeb;
}

.result {
  text-align: center;
  background: #f1f5ff;
  border-radius: 12px;
  padding: 22px;
  margin-top: 25px;
}

.result h2 {
  color: #243b55;
  font-size: 20px;
}

.bmi-value {
  font-size: 42px;
  font-weight: bold;
  color: #4568dc;
  margin: 12px 0;
}

.category {
  color: #b06ab3;
  font-size: 21px;
  font-weight: bold;
}

.message {
  color: #666;
  margin-top: 10px;
  font-size: 13px;
}

.error {
  color: #d93025;
  text-align: center;
  margin-top: 15px;
}

.info {
  background: #f8f9fc;
  padding: 18px;
  margin-top: 25px;
  border-radius: 10px;
}

.info h3 {
  color: #243b55;
  margin-bottom: 12px;
}

.info p {
  color: #555;
  font-size: 14px;
  margin: 8px 0;
}

footer {
  color: white;
  text-align: center;
  margin-top: 25px;
  font-size: 13px;
}

@media (max-width: 480px) {
  .calculator {
    padding: 25px 20px;
  }

  .header h1 {
    font-size: 25px;
  }

  .bmi-value {
    font-size: 35px;
  }
}
```
App.jsx
```

import React, { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight.");
      setBmi(null);
      setCategory("");
      return;
    }

    const heightInMeters = h / 100;
    const result = w / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(2));
    setError("");

    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result < 25) {
      setCategory("Normal Weight");
    } else if (result < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
    setError("");
  };

  return (
    <div className="app">
      <div className="calculator">

        <div className="header">
          <div className="icon">⚖️</div>
          <h1>BMI Calculator</h1>
          <p>Check your Body Mass Index</p>
        </div>

        <form onSubmit={calculateBMI}>
          <div className="input-group">
            <label>Height (cm)</label>
            <input
              type="number"
              placeholder="Enter your height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              min="1"
              step="any"
              required
            />
          </div>

          <div className="input-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              placeholder="Enter your weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="0.1"
              step="any"
              required
            />
          </div>

          <button type="submit" className="calculate-btn">
            Calculate BMI
          </button>

          <button
            type="button"
            className="reset-btn"
            onClick={resetCalculator}
          >
            Reset
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {bmi !== null && (
          <div className="result">
            <h2>Your BMI Result</h2>
            <div className="bmi-value">{bmi}</div>
            <p className="category">{category}</p>
            <p className="message">
              Your BMI calculation is complete!
            </p>
          </div>
        )}

        <div className="info">
          <h3>BMI Categories</h3>
          <p>Below 18.5 - Underweight</p>
          <p>18.5 to 24.9 - Normal Weight</p>
          <p>25 to 29.9 - Overweight</p>
          <p>30 and above - Obese</p>
        </div>

      </div>

      <footer>
        Designed by Harini N | Register No: 212223040057
      </footer>
    </div>
  );
}

export default App;
```
Index.css
```

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button,
input {
  font-family: inherit;
}
```
## Output :

![alt text](image.png)

## Result
Thus, a responsive and interactive BMI Calculator was
successfully developed using React.js. The application
calculates Body Mass Index and displays the corresponding
health category.

