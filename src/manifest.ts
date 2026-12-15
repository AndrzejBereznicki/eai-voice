const manifest = {
  id: "eai-voice",
  apiVersion: 1,
  version: "0.2.0",
  displayName: "Głos (przeniesiony do 6. Na żywo + Głos, do odinstalowania)",
  description: "Wycofany (ZHC-1247): dyktowanie i czytanie na głos działają teraz w pluginie eai-live („6. Na żywo + Głos”). Ten plugin nie pokazuje już nic w UI; Board może go odinstalować.",
  author: "EkspertAI",
  categories: ["ui"],
  capabilities: [
    "plugin.state.read",
    "plugin.state.write",
    "issues.create",
    "issue.comments.read",
    "issue.comments.create",
    "issue.comments.create_human_attributed",
  ],
  entrypoints: {
    worker: "./dist/worker.js",
  },
  // ZHC-1247: all UI slots moved to eai-live ("6. Na żywo + Głos"). No `ui` block left (the host
  // schema needs >= 1 slot when present), so nothing shows twice until Board uninstalls this.
};

export default manifest;
