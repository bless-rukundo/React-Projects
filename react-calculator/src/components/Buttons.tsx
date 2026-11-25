import Button from "./button";

function Buttons() {
  const buttons = [
    "AC", "+/-", "%", "÷",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
     "","0", ".", "="
  ];

  return (
    <div className="grid grid-cols-4 gap-0">
      {buttons.map((btn)=>(
        <Button 
        key={btn}
        label={btn} 
        onClick={() => {}}
        variant={
          btn === "AC" 
            ? "action"
            : [ "÷", "*", "-", "+", "="].includes(btn)
              ? "operator"
              : ["+/-", "%"].includes(btn)
                ? "operatorZ"
                : "number"
        }
        />
      ))}
    </div>
  );
}

export default Buttons;