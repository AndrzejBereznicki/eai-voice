// src/manifest.ts
var manifest = {
  id: "eai-voice",
  apiVersion: 1,
  version: "0.2.0",
  displayName: "G\u0142os (przeniesiony do 6. Na \u017Cywo + G\u0142os, do odinstalowania)",
  description: "Wycofany (ZHC-1247): dyktowanie i czytanie na g\u0142os dzia\u0142aj\u0105 teraz w pluginie eai-live (\u201E6. Na \u017Cywo + G\u0142os\u201D). Ten plugin nie pokazuje ju\u017C nic w UI; Board mo\u017Ce go odinstalowa\u0107.",
  author: "EkspertAI",
  categories: ["ui"],
  capabilities: [
    "plugin.state.read",
    "plugin.state.write",
    "issues.create",
    "issue.comments.read",
    "issue.comments.create",
    "issue.comments.create_human_attributed"
  ],
  entrypoints: {
    worker: "./dist/worker.js"
  }
  // ZHC-1247: all UI slots moved to eai-live ("6. Na żywo + Głos"). No `ui` block left (the host
  // schema needs >= 1 slot when present), so nothing shows twice until Board uninstalls this.
};
var manifest_default = manifest;
export {
  manifest_default as default
};
