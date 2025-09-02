import React from "react";

function Result({ result }) {
  return (
    <div className="result">
      <h2>Resultado:</h2>
      <p>Clase identificada: <strong>{result.classIndex}</strong></p>
      <p>Probabilidad: {(result.probability * 100).toFixed(2)}%</p>
    </div>
  );
}

export default Result;