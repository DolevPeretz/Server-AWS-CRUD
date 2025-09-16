import "dotenv/config";
import { createApp } from "./app.js";

const { PORT = 5000 } = process.env;

const app = createApp();
app.listen(PORT, () => {
  console.log(`⚡ Server running at http://localhost:${PORT}`);
});
