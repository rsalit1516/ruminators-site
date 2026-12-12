const { cpSync, existsSync } = require("node:fs");

// next build's standalone output omits static assets and public/; the standalone server needs both.
cpSync(".next/static", ".next/standalone/.next/static", { recursive: true });
if (existsSync("public")) {
  cpSync("public", ".next/standalone/public", { recursive: true });
}
