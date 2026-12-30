"use client";

import { useState } from "react";

export default function Page() {
  const [report, setReport] = useState("");

  async function loadStyles() {
    const items = await Promise.all([import("./a"), import("./b"), import("./c")]);
    const files = Array.from(document.styleSheets)
      .filter((sheet) => sheet.href && new URL(sheet.href).origin === location.origin)
      .map((sheet) => ({
        file: new URL(sheet.href).pathname,
        selectors: Array.from(sheet.cssRules, (rule) => rule.selectorText)
          .filter((name) => name?.includes("3574")),
      }))
      .filter(({ selectors }) => selectors.includes(".shared3574"));
    setReport(JSON.stringify({
      loaded: items.map((item) => item.id),
      sharedCopies: files.length,
      files,
    }, null, 2));
  }

  return (
    <main>
      <h1>Shared CSS across dynamic imports</h1>
      <button id="load" onClick={loadStyles}>Load three modules</button>
      <p className="shared3574">The shared rule sets this text color.</p>
      <pre id="report">{report}</pre>
    </main>
  );
}
