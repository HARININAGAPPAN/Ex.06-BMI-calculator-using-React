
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
