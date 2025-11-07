// API client for backend server communication
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

/**
 * Fetch all books from the backend
 * GET /books
 */
export async function getAllBooks() {
  const res = await fetch(`${API_BASE}/books`, {
    cache: "no-store", // Always fetch fresh data for now
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch books: ${res.status}`);
  }
  return res.json();
}

/**
 * Fetch a single book by ID
 * Since backend doesn't have GET /books/:id yet, we fetch all and filter client-side
 */
export async function getBookById(id) {
  const books = await getAllBooks();
  return books.find((book) => book.id === Number(id));
}

/**
 * Register a new user
 * POST /users
 */
export async function registerUser(data) {
  const res = await fetch(`${API_BASE}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error(`Failed to register user: ${res.status}`);
  }
  return res.json();
}

export default {
  getAllBooks,
  getBookById,
  registerUser,
};
