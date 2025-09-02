import React, { useState } from "react";
import UploadImage from "./components/UploadImage";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="app">
      <h1>🖼️ Clasificador de Imágenes con IA</h1>
      <UploadImage setResult={setResult} />
      {result && <Result result={result} />}
    </div>
  );
}

export default App;