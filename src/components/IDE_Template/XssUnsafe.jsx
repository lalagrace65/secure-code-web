import { useState } from "react";
import { Editor } from "@monaco-editor/react";

export default function XssUnsafe() {
  const [code, setCode] = useState(`<!DOCTYPE html>
  <html>
    <head>
      <title>Unsafe Comment Section</title>
    </head>
    <body>
      <h2>Comment Box (Unsafe)</h2>
      <input id="msg" placeholder="Type your comment">
      <button onclick="post()">Post</button>
      <div id="comments"></div>
        <script>
        function post() {
        let message = document.getElementById("msg").value;
        document.getElementById("comments").innerHTML += "<p>" + message +
        "</p>";
        }
        </script>
    </body>
  </html>`);

  return (
    
    <div className="row-container">
        <div className="left-pane">
            <Editor
                height="50vh"
                width="50vh"
                defaultLanguage="html"
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || "")}
            />
        </div>

        <div className="right-pane">
            <iframe
            title="preview"
            className="preview-frame"
            srcDoc={code}
            />
        </div>
    </div>

  );
}
