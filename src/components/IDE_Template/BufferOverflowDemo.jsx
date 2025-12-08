import { useState } from "react";
import Editor from "@monaco-editor/react";

export default function BufferOverflowDemo() {
  const unsafeC = `// ❌ UNSAFE BUFFER OVERFLOW EXAMPLE
#include <stdio.h>
#include <string.h>

int main() {
    char buffer[8];
    // Copies user input WITHOUT checking buffer size
    gets(buffer);        // vulnerable function
    printf("You entered: %s\\n", buffer);
    return 0;
}
`;

  const safeC = `// ✅ SAFE BUFFER HANDLING EXAMPLE
#include <stdio.h>
#include <string.h>

int main() {
    char buffer[8];
    // Uses bounded copy to prevent overflow
    fgets(buffer, sizeof(buffer), stdin);
    printf("You entered: %s\\n", buffer);
    return 0;
}
`;

  const [unsafeCode] = useState(unsafeC);
  const [safeCode] = useState(safeC);

  const [input, setInput] = useState("");
  const [unsafeOutput, setUnsafeOutput] = useState("");
  const [safeOutput, setSafeOutput] = useState("");

  const runUnsafe = () => {
    if (input.length > 8) {
      setUnsafeOutput(
        "🔴 Buffer Overflow Triggered!\n" +
        "Input exceeded 8 bytes and overwrote memory.\n\n" +
        "(Simulated result: Program crash or memory corruption)"
      );
    } else {
      setUnsafeOutput(
        "You entered: " + input + "\n(No overflow detected)"
      );
    }
  };

  const runSafe = () => {
    if (input.length > 8) {
      setSafeOutput(
        "🟢 Input trimmed safely using bounded fgets().\n" +
        "Stored value: " + input.substring(0,8)
      );
    } else {
      setSafeOutput("Stored safely: " + input);
    }
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Buffer Overflow Demonstration</h1>

      {/* INPUT FIELD */}
      <input
        style={{ padding: "8px", width: "300px", marginBottom: "20px" }}
        placeholder="Enter a string..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div style={{ display: "flex", gap: "20px" }}>
        
        {/* UNSAFE BOX */}
        <div style={{ flex: 1 }}>
          <h2 style={{ color: "red" }}>❌ Unsafe (gets())</h2>
          <Editor
            height="35vh"
            defaultLanguage="c"
            theme="vs-dark"
            value={unsafeCode}
            options={{ readOnly: true }}
          />
          <button onClick={runUnsafe} style={{ marginTop: "10px" }}>
            Run Unsafe Program
          </button>
          <pre style={{
            background: "#300",
            padding: "10px",
            marginTop: "10px",
            height: "30vh",
            overflow: "auto"
          }}>
            {unsafeOutput}
          </pre>
        </div>

        {/* SAFE BOX */}
        <div style={{ flex: 1 }}>
          <h2 style={{ color: "lightgreen" }}>✅ Safe (fgets())</h2>
          <Editor
            height="35vh"
            defaultLanguage="c"
            theme="vs-dark"
            value={safeCode}
            options={{ readOnly: true }}
          />
          <button onClick={runSafe} style={{ marginTop: "10px" }}>
            Run Safe Program
          </button>
          <pre style={{
            background: "#033",
            padding: "10px",
            marginTop: "10px",
            height: "30vh",
            overflow: "auto"
          }}>
            {safeOutput}
          </pre>
        </div>

      </div>
    </div>
  );
}
