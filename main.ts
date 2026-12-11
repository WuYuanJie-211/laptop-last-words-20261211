import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Tell my SSD I loved it — and delete those 84 unread PDFs rotting in your Downloads folder.";

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry gate failed: ${line.length} chars`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
chmodSync(out, 0o644);
