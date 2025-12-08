import { useState } from "react";
import Editor from "@monaco-editor/react";

export default function SqlInjectionDemo() {
  const unsafeDefault = `// ❌ UNSAFE CODE
// User input is placed directly into the SQL query

function runQuery(userInput) {
  const query = "SELECT * FROM users WHERE name = '" + userInput + "'";
  return query;
}
`;

  const safeDefault = `// ✅ SAFE CODE
// Uses parameterized queries (placeholders)

function runQuery(userInput) {
  const query = "SELECT * FROM users WHERE name = ?";
  const params = [userInput];
  return { query, params };
}
`;

  const [unsafeCode, setUnsafeCode] = useState(unsafeDefault);
  const [safeCode, setSafeCode] = useState(safeDefault);

  const [userInput, setUserInput] = useState("");
  const [unsafeResult, setUnsafeResult] = useState("");
  const [safeResult, setSafeResult] = useState("");

  // FAKE DATABASE
  const fakeUsers = [
    { id: 1, name: "Grace", role: "Admin" },
    { id: 2, name: "Angel", role: "User" },
    { id: 3, name: "Mike", role: "User" }
  ];

  // Run UNSAFE SQL injection
  const runUnsafe = () => {
    const query = `SELECT * FROM users WHERE name = '${userInput}'`;

    // Simulate SQL Injection (classic example)
    if (userInput === "' OR '1'='1") {
      setUnsafeResult("🔴 SQL Injection Triggered:\nReturning ALL users\n\n" + JSON.stringify(fakeUsers, null, 2));
      return;
    }

    const match = fakeUsers.filter(u => u.name === userInput);
    setUnsafeResult("Query: " + query + "\n\nResult:\n" + JSON.stringify(match, null, 2));
  };

  // Run SAFE SQL (parameterized)
  const runSafe = () => {
    const query = "SELECT * FROM users WHERE name = ?";
    const params = [userInput];

    const match = fakeUsers.filter(u => u.name === userInput);

    setSafeResult(
      "Query: " + query +
      "\nParams: " + JSON.stringify(params) +
      "\n\nResult:\n" + JSON.stringify(match, null, 2)
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "#fff" }}>SQL Injection Demonstration</h1>

      {/* USER INPUT FIELD */}
      <div style={{ marginBottom: "20px" }}>
        <input
          style={{ padding: "8px", width: "300px" }}
          placeholder="Enter name or an attack payload"
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        {/* UNSAFE COLUMN */}
        <div style={{ flex: 1 }}>
          <h2 style={{ color: "red" }}>❌ Unsafe SQL</h2>
          <Editor
            height="35vh"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={unsafeCode}
            onChange={(v) => setUnsafeCode(v || "")}
          />
          <button onClick={runUnsafe} style={{ marginTop: "10px" }}>
            Run Unsafe Query
          </button>

          <pre
            style={{
              background: "#300",
              color: "white",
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
          <h2 style={{ color: "lightgreen" }}>✅ Safe SQL (Parameterized)</h2>
          <Editor
            height="35vh"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={safeCode}
            onChange={(v) => setSafeCode(v || "")}
          />
          <button onClick={runSafe} style={{ marginTop: "10px" }}>
            Run Safe Query
          </button>

          <pre
            style={{
              background: "#033",
              color: "white",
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
