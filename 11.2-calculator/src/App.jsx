import { useState } from "react";
import "./App.css";

function App() {
  const [firstNumber, setFirstNumber] = useState("");
  const [secondNumber, setSecondNumber] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState("");

  const handleCompute = () => {
    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);

    if (firstNumber === "" || secondNumber === "") {
      alert("Please enter both numbers!");
      return;
    }

    if (isNaN(num1) || isNaN(num2)) {
      alert("Please enter valid numbers!");
      return;
    }

    let answer;

    switch (operator) {
      case "+":
        answer = num1 + num2;
        break;

      case "-":
        answer = num1 - num2;
        break;

      case "*":
        answer = num1 * num2;
        break;

      case "/":
        if (num2 === 0) {
          alert("Cannot divide by zero!");
          return;
        }

        answer = num1 / num2;
        break;

      default:
        answer = "";
        break;
    }

    setResult(answer);
  };

  return (
    <div className="calculator-container">
      <div className="form-row">
        <label>First:</label>
        <input
          type="number"
          value={firstNumber}
          onChange={(event) => setFirstNumber(event.target.value)}
        />
      </div>

      <div className="form-row">
        <label>Second:</label>
        <input
          type="number"
          value={secondNumber}
          onChange={(event) => setSecondNumber(event.target.value)}
        />
      </div>

      <div className="form-row">
        <label>Operator</label>
        <select
          value={operator}
          onChange={(event) => setOperator(event.target.value)}
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">×</option>
          <option value="/">÷</option>
        </select>
      </div>

      <div className="button-row">
        <button onClick={handleCompute}>Compute</button>
      </div>

      <div className="form-row">
        <label>Result:</label>
        <input type="text" value={result} readOnly />
      </div>
    </div>
  );
}

export default App;