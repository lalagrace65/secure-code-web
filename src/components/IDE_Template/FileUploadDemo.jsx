import { useState } from "react";
import Editor from "@monaco-editor/react";

export default function FileUploadDemo() {
  // Example vulnerable backend code (PHP)
  const unsafeCode = `// ❌ UNSAFE FILE UPLOAD (PHP)
<?php
// Directly accepting file without checking type or size
$uploadPath = "uploads/" . $_FILES["file"]["name"];
move_uploaded_file($_FILES["file"]["tmp_name"], $uploadPath);
// Attacker can upload .php shell
?>`;

  // Example secure backend (Node.js / Express)
  const safeCode = `// ✅ SAFE FILE UPLOAD (Node.js + Multer)
const allowedTypes = ['image/png', 'image/jpeg'];
const limits = { fileSize: 2 * 1024 * 1024 }; // max 2MB

upload.single('file')

app.post('/upload', (req, res) => {
  if (!allowedTypes.includes(req.file.mimetype)) {
    return res.status(400).send("Invalid file type.");
  }
  res.send("File uploaded safely!");
});`;

  const [selectedFile, setSelectedFile] = useState(null);
  const [unsafeResult, setUnsafeResult] = useState("");
  const [safeResult, setSafeResult] = useState("");

  // Simulated server handling
  const runUnsafeUpload = () => {
    if (!selectedFile) {
      setUnsafeResult("No file selected");
      return;
    }

    const fileName = selectedFile.name;

    if (fileName.endsWith(".php") || fileName.endsWith(".exe")) {
      setUnsafeResult(
        `🔴 UNSAFE: Malicious file uploaded!\nFile saved as: ${fileName}\n\n` +
        `This could allow remote code execution.`
      );
    } else {
      setUnsafeResult(
        `File uploaded (no checks): ${fileName}\n⚠️ Still unsafe—no validation performed.`
      );
    }
  };

  const runSafeUpload = () => {
    if (!selectedFile) {
      setSafeResult("No file selected");
      return;
    }

    const file = selectedFile;
    const allowedTypes = ["image/png", "image/jpeg"];
    const maxSize = 2 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      setSafeResult("🟢 SAFE: Upload blocked — Invalid file type.");
      return;
    }

    if (file.size > maxSize) {
      setSafeResult("🟢 SAFE: Upload blocked — File too large.");
      return;
    }

    setSafeResult(`🟢 SAFE: File accepted – ${file.name}`);
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Insecure File Upload Demonstration</h1>

      {/* File selection */}
      <input
        type="file"
        onChange={(e) => setSelectedFile(e.target.files[0])}
        style={{ marginBottom: "20px" }}
      />

      <div style={{ display: "flex", gap: "20px" }}>
        
        {/* UNSAFE COLUMN */}
        <div style={{ flex: 1 }}>
          <h2 style={{ color: "red" }}>❌ Unsafe Upload</h2>
          <Editor
            height="35vh"
            defaultLanguage="php"
            theme="vs-dark"
            value={unsafeCode}
            options={{ readOnly: true }}
          />

          <button onClick={runUnsafeUpload} style={{ marginTop: "10px" }}>
            Upload (Unsafe)
          </button>

          <pre
            style={{
              background: "#300",
              padding: "10px",
              marginTop: "10px",
              height: "30vh",
              overflow: "auto"
            }}
          >
            {unsafeResult}
          </pre>
        </div>

        {/* SAFE COLUMN */}
        <div style={{ flex: 1 }}>
          <h2 style={{ color: "lightgreen" }}>✅ Safe Upload</h2>
          <Editor
            height="35vh"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={safeCode}
            options={{ readOnly: true }}
          />

          <button onClick={runSafeUpload} style={{ marginTop: "10px" }}>
            Upload (Safe)
          </button>

          <pre
            style={{
              background: "#033",
              padding: "10px",
              marginTop: "10px",
              height: "30vh",
              overflow: "auto"
            }}
          >
            {safeResult}
          </pre>
        </div>
      </div>
    </div>
  );
}
