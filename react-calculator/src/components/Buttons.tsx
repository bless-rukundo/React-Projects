
import { useState } from "react";
import Button from "./button";
import Display from "./Display";

function Buttons() {
  const buttons = [
    "AC", "+/-", "%", "÷",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "", "0", ".", "="
  ];

   const [display, setDisplay] = useState("");
  const [firstNumber, setFirstNumber] = useState<number | null>(null);
  const [operator, setOperator] = useState("");
  const [newNumber, setNewNumber] = useState(false);
  function handleClick(value: string) {
    setDisplay((previousDisplay) => previousDisplay + value);

    if (value === "AC") {
      setDisplay("");
      setFirstNumber(null);
      setOperator("");
      setNewNumber(false);
      return;
    }

    if (value === "%") {
      if (display !== "") {
        setDisplay(String(Number(display) / 100));
      }
      return;
    }

    if (value === ".") {
      if (!display.includes(".")) {
        setDisplay(display === "" || newNumber ? "0." : display + ".");
        setNewNumber(false);
      }
      return;
    }


    if (["+", "-", "*", "÷"].includes(value)) {
      if (display === "") return;

      setFirstNumber(Number(display));
      setOperator(value);
      setNewNumber(true);
      return;
    }

        if (value === "=") {
      if (firstNumber === null || !operator || display === "") return;

      const secondNumber = Number(display);
      let result = 0;

      switch (operator) {
        case "+":
          result = firstNumber + secondNumber;
          break;
        case "-":
          result = firstNumber - secondNumber;
          break;
        case "*":
          result = firstNumber * secondNumber;
          break;
        case "÷":
          result = secondNumber === 0
            ? NaN
            : firstNumber / secondNumber;
          break;
      }

      setDisplay(Number.isFinite(result) ? String(result) : "Error");
      setFirstNumber(null);
      setOperator("");
      setNewNumber(true);
      return;
    }
  }

  return (
    <div className="w-70">
      <Display value={display} />

      <div className="grid grid-cols-4 gap-0">

{buttons.map((btn, index) => (
  
  <Button
    key={index}
    label={btn}
    variant={
      ["÷", "*", "-", "+", "="].includes(btn)
        ? "operator"
        : ["AC", "+/-", "%"].includes(btn)
        ? "action"
        : "number"
    }
    onClick={() => handleClick(btn)}
  />
))}

      </div>
    </div>
  );
}

export default Buttons;
