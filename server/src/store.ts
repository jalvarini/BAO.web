import { randomUUID } from "node:crypto";

export interface Bookmark {
  id: string;
  title: string;
  url: string;
  createdAt: string;
}

export interface NewBookmark {
  title: string;
  url: string;
}

/**
 * Minimal in-memory data store. Kept intentionally simple so the development
 * environment has a real, runnable end-to-end flow without external services.
 */
export class BookmarkStore {
  private bookmarks: Bookmark[] = [];

  constructor(seed: NewBookmark[] = []) {
    for (const item of seed) {
      this.add(item);
    }
  }

  list(): Bookmark[] {
    return [...this.bookmarks].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }

  add({ title, url }: NewBookmark): Bookmark {
    const bookmark: Bookmark = {
      id: randomUUID(),
      title: title.trim(),
      url: url.trim(),
      createdAt: new Date().toISOString(),
    };
    this.bookmarks.push(bookmark);
    return bookmark;
  }

  remove(id: string): boolean {
    const before = this.bookmarks.length;
    this.bookmarks = this.bookmarks.filter((b) => b.id !== id);
    return this.bookmarks.length < before;
  }
}
