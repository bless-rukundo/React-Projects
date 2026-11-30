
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
