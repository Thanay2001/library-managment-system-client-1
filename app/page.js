import Image from "next/image";
import Link from "next/link";
import { getAllBooks } from "../lib/api";

export default async function Home() {
  let books = [];
  let error = null;

  try {
    books = await getAllBooks();
  } catch (err) {
    error = err.message;
    console.error("Failed to fetch books:", err);
  }

  return (
    <div className="home-root">
      <section className="dashboard grid gap-6">
        {error && (
          <div className="p-4 rounded-md border bg-red-50 text-red-700">
            <strong>Error loading books:</strong> {error}. Make sure the backend server is running at http://localhost:8080
          </div>
        )}

        <div className="stats-grid grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="stat-card p-4 rounded-md border bg-[color:var(--panel)]">
            <div className="text-sm text-[color:var(--muted)]">Total books</div>
            <div className="text-2xl font-semibold">{books.length || 0}</div>
          </div>
          <div className="stat-card p-4 rounded-md border bg-[color:var(--panel)]">
            <div className="text-sm text-[color:var(--muted)]">Active members</div>
            <div className="text-2xl font-semibold">1,234</div>
          </div>
          <div className="stat-card p-4 rounded-md border bg-[color:var(--panel)]">
            <div className="text-sm text-[color:var(--muted)]">Loans today</div>
            <div className="text-2xl font-semibold">52</div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-3">New & recommended</h2>
          {books.length === 0 && !error && (
            <p className="text-sm text-[color:var(--muted)]">No books available yet. Add some via the backend API.</p>
          )}
          <div className="books-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.map((b) => (
              <article key={b.id} className="book-card p-4 rounded-md border bg-[color:var(--card)]">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-28 rounded-sm flex-shrink-0 overflow-hidden bg-gray-100">
                    {b.pictureUrl ? (
                      <Image
                        src={b.pictureUrl}
                        alt={`${b.title} cover`}
                        width={80}
                        height={112}
                        className="block object-cover"
                      />
                    ) : (
                      <div className="w-20 h-28 bg-gray-200 flex items-center justify-center text-xs text-gray-500">
                        No cover
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{b.title}</h3>
                    <div className="text-sm text-[color:var(--muted)]">{b.author} — {b.publicationYear}</div>
                    <div className="mt-3 flex gap-2">
                      <Link href={`/books/${b.id}`} className="btn-outline px-3 py-1 rounded text-sm inline-block">Details</Link>
                      <button className="btn-primary px-3 py-1 rounded text-sm">Borrow</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
