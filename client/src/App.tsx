import { useEffect, useState, type FormEvent } from "react";
import {
  createBookmark,
  deleteBookmark,
  fetchBookmarks,
  type Bookmark,
} from "./api";

export default function App() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    try {
      setBookmarks(await fetchBookmarks());
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    try {
      await createBookmark({ title, url });
      setTitle("");
      setUrl("");
      await refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    try {
      await deleteBookmark(id);
      await refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1>
          BAO<span>.web</span>
        </h1>
        <p>A tiny bookmarks manager to prove the environment runs end to end.</p>
      </header>

      <form className="card form" onSubmit={handleSubmit}>
        <div className="form__row">
          <input
            aria-label="Title"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            aria-label="URL"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
          <button type="submit">Add bookmark</button>
        </div>
        {error && <p className="form__error">{error}</p>}
      </form>

      <section className="card">
        <div className="list__header">
          <h2>Saved bookmarks</h2>
          <span className="badge">{bookmarks.length}</span>
        </div>
        {loading ? (
          <p className="muted">Loading…</p>
        ) : bookmarks.length === 0 ? (
          <p className="muted">No bookmarks yet. Add your first one above.</p>
        ) : (
          <ul className="list">
            {bookmarks.map((b) => (
              <li key={b.id} className="list__item">
                <div>
                  <a href={b.url} target="_blank" rel="noreferrer">
                    {b.title}
                  </a>
                  <span className="list__url">{b.url}</span>
                </div>
                <button
                  className="list__delete"
                  onClick={() => handleDelete(b.id)}
                  aria-label={`Delete ${b.title}`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
