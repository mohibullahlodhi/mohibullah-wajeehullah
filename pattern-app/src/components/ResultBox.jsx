export default function ResultBox({ result }) {
  if (!result) return null;

  return (
    <div className="mt-6 bg-green-100 border border-green-600 p-4 rounded-xl w-full max-w-xl mx-auto">
      <h2 className="font-bold text-lg">Result From Backend:</h2>
      <p className="text-gray-800 mt-2">{result}</p>
    </div>
  );
}
