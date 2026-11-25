type DisplayProps = {
  expression: string;
  result: number;
};

function Display({ expression, result }: DisplayProps) {
  return (
    <>
    <div className="bg-gray-900 p-4 rounded-xl mb-4 text-right">
      {/* Current expression */}
      <div className="text-gray-400 text-lg min-h-8">
        {expression}
      </div>

      {/* Current result */}
      <div className="text-white text-4xl font-bold min-h-12">
        {result}
      </div>

    </div>
    </>
  );
}

export default Display;