import React, { useState } from "react";

export default function App() {
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  const handleImage = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/jpg", "image/gif", "image/webp"];

    if (!validTypes.includes(file.type)) {
      setError("HEIC not supported! Please upload JPG, PNG, GIF, or WEBP.");
      setImage(null);
      return;
    }

    setError("");
    setImage(URL.createObjectURL(file));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Image Preview App</h2>

      <input type="file" accept="image/*" onChange={handleImage} />

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {image && (
        <div style={{ marginTop: "20px" }}>
          <h3>Preview:</h3>
          <img
            src={image}
            alt="Preview"
            width="300"
            style={{ border: "2px solid black", padding: "10px" }}
          />
        </div>
      )}
    </div>
  );
}
