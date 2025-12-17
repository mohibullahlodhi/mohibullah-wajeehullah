import { useState } from "react";
import FileUpload from "../Components/FileUpload";
import ResultBox from "../Components/ResultBox";
import Background from "../components/Backgorund";

export default function Home() {
  const [result, setResult] = useState("");

  const images = [
    "/assets/img-1.jpg",
    "/assets/img-2.jpg",
    "/assets/img-3.jpg",
  ];

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center p-6 text-white">
      
      {/* Background Carousel */}
      <Background images={images} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl">
        <h1 className="text-center text-3xl font-bold mb-6 drop-shadow">
          Upload Text File for Pattern Recognition
        </h1>

        <FileUpload setResult={setResult} />
        <ResultBox result={result} />
      </div>

    </section>
  );
}
