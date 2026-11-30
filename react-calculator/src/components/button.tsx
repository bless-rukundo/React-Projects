type ButtonProps = {
  label: string;
  onClick: () => void;
  variant?: "number" | "operator" | "action" | "operatorZ";
};

function Button({
  label,
  onClick,
  variant = "action"
}: ButtonProps) {

  const styles = {
    number: "bg-gray-100 text-black hover:bg-yellow-200",
    operator: "bg-orange-500 text-white",
    operatorZ: "bg-gray-100 text-black",
    action: "bg-gray-100 text-black"
  };

  return (
    <button
      onClick={onClick} className={`${styles[variant]} p-5 text-xl border rounded-2xl`}>
      {label}
    </button>
  );
}

export default Button;