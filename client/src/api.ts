export interface Bookmark {
  id: string;
  title: string;
  url: string;
  createdAt: string;
}

const JSON_HEADERS = { "Content-Type": "application/json" };

export async function fetchBookmarks(): Promise<Bookmark[]> {
  const res = await fetch("/api/bookmarks");
  if (!res.ok) throw new Error("Failed to load bookmarks");
  return res.json();
}

export async function createBookmark(input: {
  title: string;
  url: string;
}): Promise<Bookmark> {
  const res = await fetch("/api/bookmarks", {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? "Failed to create bookmark");
  }
  return res.json();
}

export async function deleteBookmark(id: string): Promise<void> {
  const res = await fetch(`/api/bookmarks/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete bookmark");
}
