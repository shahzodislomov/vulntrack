import { createApp } from "./app.js";

const port = Number.parseInt(process.env.API_PORT ?? "4000", 10);
const server = createApp().listen(port, () => {
  console.log(`VulnTrack API listening on http://localhost:${port}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
