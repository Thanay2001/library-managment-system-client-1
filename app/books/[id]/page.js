import Image from "next/image";
import { getAllBooks, getBookById } from "../../../lib/api";

export async function generateStaticParams() {
  try {
    const books = await getAllBooks();
    return books.map((b) => ({ id: String(b.id) }));
  } catch (error) {
    console.error("Failed to generate static params:", error);
    return [];
  }
}

export default async function BookPage({ params }) {
  const { id } = await params;
  let book = null;
  let error = null;

  try {
    book = await getBookById(id);
  } catch (err) {
    error = err.message;
    console.error("Failed to fetch book:", err);
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <div className="p-4 rounded-md border bg-red-50 text-red-700">
          <strong>Error loading book:</strong> {error}
        </div>
      </div>
    );
  }

  if (!book) {
    return <div className="container mx-auto p-6">Book not found</div>;
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid md:grid-cols-[200px_1fr] gap-6">
        <div>
          {book.pictureUrl ? (
            <Image src={book.pictureUrl} alt={`${book.title} cover`} width={160} height={220} className="rounded" />
          ) : (
            <div className="w-40 h-56 bg-gray-200 rounded flex items-center justify-center text-sm text-gray-500">
              No cover available
            </div>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-semibold mb-2">{book.title}</h1>
          <div className="text-sm text-[color:var(--muted)] mb-4">{book.author} — {book.publicationYear}</div>
          <div className="mb-4">
            <div className="text-sm"><strong>Available:</strong> {book.availableCopies} of {book.totalCopies} copies</div>
          </div>
          <div className="flex gap-2">
            <button className="btn-primary px-3 py-2 rounded">Borrow</button>
            <button className="btn-outline px-3 py-2 rounded">Reserve</button>
          </div>
        </div>
      </div>
    </div>
  );
}
