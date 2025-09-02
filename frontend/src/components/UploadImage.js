import React, { useState } from "react";

const UploadImage = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Manejo del cambio de imagen
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Subida y clasificación
  const handleUpload = async () => {
    if (!image) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await fetch("http://localhost:5000/api/classify", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setPredictions(data.predictions || []);
    } catch (error) {
      console.error("Error al clasificar:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Clasificador de Imágenes con IA
      </h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="mb-4"
      />

      {preview && (
        <div className="mb-4">
          <img
            src={preview}
            alt="Preview"
            className="w-64 h-64 object-cover rounded shadow mx-auto"
          />
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={loading}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg shadow"
      >
        {loading ? "Clasificando..." : "Clasificar Imagen"}
      </button>

      {/* Resultados */}
      {predictions.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-3">Resultados:</h2>
          <ul className="space-y-3">
            {predictions.map((p, index) => {
              const prob = Math.round(p.probability * 100);
              return (
                <li key={index} className="p-3 border rounded-lg shadow-sm">
                  <p className="font-medium">
                    {p.className} — <span>{prob}%</span>
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-4 mt-2">
                    <div
                      className="bg-green-500 h-4 rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${prob}%` }}
                    ></div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default UploadImage;