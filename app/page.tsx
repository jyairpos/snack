import { readFileSync } from "node:fs";
import { join } from "node:path";

export default function POSPage() {
  const posHtml = readFileSync(join(process.cwd(), "index.html"), "utf8");

  return (
    <iframe
      title="Jyair’s Snack POS"
      srcDoc={posHtml}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: 0,
        display: "block",
      }}
    />
  );
}
