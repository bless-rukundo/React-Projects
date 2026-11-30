
type DisplayProps = {
  value: string;
};

function Display({ value }: DisplayProps) {
  return (
    <div className="w-70 rounded-2xl bg-gray-900 text-white p-5 text-right text-3xl min-h-24 flex items-center justify-end">
      {value || "0"}
    </div>
  );
}

export default Display;
