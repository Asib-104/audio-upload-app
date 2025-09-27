import React, { useState, useEffect } from "react";

export default function App() {
  // Load text from localStorage or default
  const [authorText, setAuthorText] = useState(
    localStorage.getItem("authorText") ||
      `🌸 Please read this text and upload your file:
"The quick brown fox jumps over the lazy dog."`
  );
  const [file, setFile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Save text to localStorage dynamically
  useEffect(() => {
    localStorage.setItem("authorText", authorText);
  }, [authorText]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first!");

    // Convert file to Base64
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64File = reader.result.split(",")[1]; // remove metadata

      const payload = {
        filename: file.name,
        mimeType: file.type || "application/octet-stream",
        file: base64File,
        text: authorText,
      };

      try {
        const response = await fetch("https://script.google.com/macros/s/AKfycbwYUOPZnCXzXvuvHg-0odp6QCB372384nVieGTqUhD25e5az0B-Sta1sr6B8rQnkFTV/exec", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const result = await response.json();
        if (result.result === "success") {
          alert("✅ File uploaded!\n" + result.url);
        } else {
          alert("❌ Error: " + result.message);
        }
      } catch (err) {
        alert("❌ Upload failed: " + err.message);
      }
    };
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Upload Any File</h1>

      <div
        style={{
          padding: "15px",
          background: "#f9f9f9",
          borderRadius: "8px",
          marginBottom: "20px",
          whiteSpace: "pre-line",
        }}
      >
        {isAdmin ? (
          <textarea
            value={authorText}
            onChange={(e) => setAuthorText(e.target.value)}
            rows={6}
            style={{ width: "100%" }}
          />
        ) : (
          authorText
        )}
      </div>

      <button
        onClick={() => setIsAdmin(!isAdmin)}
        style={{ marginBottom: "10px", padding: "5px 10px" }}
      >
        {isAdmin ? "Switch to User View" : "Switch to Admin View"}
      </button>

      {!isAdmin && (
        <>
          <input type="file" onChange={handleFileChange} />
          <button
            onClick={handleUpload}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "blue",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Upload
          </button>
        </>
      )}
    </div>
  );
}
