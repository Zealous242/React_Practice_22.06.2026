import { useState } from "react";
import "./App.css";

function Header({ name, year }) {
  return (
    <header>
      <h1>{name}</h1>
      <p>Copyright {year}</p>
    </header>
  );
}

function Factorial() {
  const [factorial, setFactorial] = useState(1);
  const [num, setNum] = useState(0);

  const calculateFactorial = (number) => {
    let result = 1;

    if (number === 0) result = 1;
    else {
      for (let i = 1; i <= number; i++) {
        result *= i;
      }
    }
    return result;
  };

  return (
    <section id="center">
     
      <div className="bmi-section-container">
         <div className="center"><h3>Factorial Calculator</h3></div>
        <div className="bmi-flex-container1">
          <label htmlFor="">Enter a positive integer:</label>
          <input type="number" defaultValue={0} min={0}  onChange={(e) => setNum(e.target.value)} />
        </div>
        <div>
          <button
            className="counter"
            onClick={() => {
              setFactorial(calculateFactorial(num));
            }}
          >
            Calculate
          </button>
        </div>
        <div className="center">
          <p>Factorial: <b>{factorial}</b></p>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const [height, setHeight] = useState(0);
  const [weight, setWeight] = useState(0);

  const [bmiValue, setbmiValue] = useState(0);

  const addFirstCount = () => {
    setTotalCount(() => (totalCount += count));
    setCount(() => (count = 0));
  };

  const bmiCondition = (bmiValue) => {
    let result = "";

    if (bmiValue < 18.5) result = "underweight";
    else if ((bmiValue >= 18.5) & (bmiValue < 25)) result = "a healthy weight";
    else if ((bmiValue >= 25) & (bmiValue < 30)) result = "overweight";
    else if (bmiValue >= 30) result = "obese";

    return result;
  };

  return (
    <>
      <div>
        <Header name="Counter App" year={new Date().getFullYear()} />
      </div>
      <section id="center">
        <div className="counterButtons">
          <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
          >
            First Count: {count}
          </button>
          <button
            type="button"
            className="counter"
            onClick={() => {
              setTotalCount(totalCount + count);
              setCount((count) => (count = 0));
            }}
          >
            Add to total
          </button>
        </div>
        <div>
          <button
            type="button"
            className="counter"
            onClick={() => setCount2((count2) => count2 + 1)}
          >
            Second Count: {count2}
          </button>
          <button
            type="button"
            className="counter"
            onClick={() => {
              setTotalCount(totalCount + count2);
              setCount2((count2) => (count2 = 0));
            }}
          >
            Add to total
          </button>
        </div>
        <div>
          <div className="flex-container1">
            <div>
              <p className="total">Total: {totalCount}</p>
            </div>
            <div>
              <button
                type="button"
                className="counter"
                onClick={() => setTotalCount(0)}
              >
                Reset Total
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="center">
        <div className="bmi-section-container">
          <div className="center"><h3>BMI Calculator</h3></div>
          <div className="bmi-flex-container1">
            <label htmlFor="">Enter your weight in kg:</label>
            <input
              type="text"
              name="weight"
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          <div className="bmi-flex-container1">
            <label htmlFor="">Enter your height in centimeters (cm):</label>
            <input
              type="text"
              name="weight"
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>
          <div>
            <button
              className="counter"
              onClick={() => {
                setbmiValue(
                  (bmiValue) => (bmiValue = weight / Math.pow(height / 100, 2)),
                );
              }}
            >
              Calculate
            </button>
          </div>
          <div className="center">
            <p>
              Your BMI is {Math.round(bmiValue * 100) / 100} and you are{" "}
              {bmiCondition(bmiValue)}
            </p>
          </div>
        </div>
      </section>
      <Factorial />
    </>
  );
}

export default App;
