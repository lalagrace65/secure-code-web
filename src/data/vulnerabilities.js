export const vulnerabilities = {
  sqlInjection: {
    title: "SQL Injection",
    description: "A vulnerability where unvalidated input alters queries.",
    safeExample: "Sanitized query using prepared statements...",
    unsafeExample: "Direct user input concat into SQL string...",
    gapAnalysis: "Unsafe allows injection, safe prevents it..."
  },

  xss: {
    title: "Cross-Site Scripting (XSS)",
    description: "Attacker injects malicious scripts into pages.",
    safeExample: "Escaping HTML before rendering...",
    unsafeExample: "Rendering raw user input...",
    gapAnalysis: "Safe neutralizes scripts, unsafe executes them..."
  },

  bufferOverflow: {
    title: "Buffer Overflow",
    description: "Writing outside memory buffer limits.",
    safeExample: "Using bounded functions like strncpy...",
    unsafeExample: "Using strcpy without checking size...",
    gapAnalysis: "Unsafe overwrites memory, safe bounds it..."
  },

  fileUpload: {
    title: "File Upload Vulnerabilities",
    description: "Unsafe uploads allow malicious files.",
    safeExample: "Validate file type + size...",
    unsafeExample: "Accepting all uploads without filtering...",
    gapAnalysis: "Unsafe executes harmful code..."
  }
};
