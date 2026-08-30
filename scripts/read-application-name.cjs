const fs = require("node:fs");
const path = require("node:path");

const workingDirectory = process.argv[2] || process.cwd();
const manifestPath = path.join(workingDirectory, "w7s.json");

if (!fs.existsSync(manifestPath)) process.exit(0);

let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
} catch (error) {
  console.error(`Invalid w7s.json: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}

if (manifest.name === undefined) process.exit(0);
if (typeof manifest.name !== "string") {
  console.error("w7s.json name must be a string.");
  process.exit(1);
}

const application = manifest.name.trim().toLowerCase();
if (!/^[a-z0-9](?:[a-z0-9._-]{0,99})$/.test(application)) {
  console.error("w7s.json name must be a valid W7S application name.");
  process.exit(1);
}

process.stdout.write(application);
