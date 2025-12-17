import { useState } from "react";
import { uploadTextPattern } from "../utils/api";

export default function FileUpload({ setResult }) {
  const [file, setFile] = useState(null);
  const [pattern, setPattern] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Select a file first!");
    if (!pattern) return alert("Enter a pattern to search!");

    const result = await uploadTextPattern(file, pattern);
    setResult(result);
  };

  return (
    <div className="bg-gradient-to from-purple-100 via-pink-100 to-blue-100 shadow-xl p-8 rounded-3xl w-full max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold text-center text-white mb-6">
        Upload Your File & Search Pattern
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-5">
        <input
          type="file"
          accept=".txt,.pdf,.docx,image/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="border-2 border-purple-300 rounded-lg p-3 w-full hover:border-purple-500 transition duration-300"
        />

        <input
          type="text"
          placeholder="Enter pattern"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          className="border-2 border-pink-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-pink-400 transition duration-300"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:scale-105 hover:from-purple-600 hover:to-pink-600 transition transform duration-300"
        >
          Upload & Analyze
        </button>
      </form>
    </div>
  );
}
