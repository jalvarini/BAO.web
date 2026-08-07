import { createApp } from "./app.js";
import { BookmarkStore } from "./store.js";

const PORT = Number(process.env.PORT ?? 3001);

const store = new BookmarkStore([
  { title: "Cursor", url: "https://cursor.com" },
  { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/" },
]);

const app = createApp(store);

app.listen(PORT, () => {
  console.log(`[bao-web] API listening on http://localhost:${PORT}`);
});
