"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "../../lib/api";

export default function LoginPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Register user via backend API (POST /users)
      // userTypeId 1 is a placeholder; adjust based on your backend user types
      await registerUser({ firstName, lastName, email, password, userTypeId: 1 });
      router.push("/");
    } catch (err) {
      setError(err.message || "Registration failed. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-md mx-auto p-6 rounded-md border bg-[color:var(--panel)]">
        <h1 className="text-2xl font-semibold mb-4">Register / Sign in</h1>
        <p className="text-sm text-[color:var(--muted)] mb-4">
          Note: This form registers a new user via the backend API. A proper login flow requires authentication (JWT/session).
        </p>
        {error && (
          <div className="mb-3 p-3 rounded bg-red-50 text-red-700 text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label className="text-sm">First Name</label>
          <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="px-3 py-2 border rounded" type="text" required />
          <label className="text-sm">Last Name</label>
          <input value={lastName} onChange={(e) => setLastName(e.target.value)} className="px-3 py-2 border rounded" type="text" required />
          <label className="text-sm">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="px-3 py-2 border rounded" type="email" required />
          <label className="text-sm">Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} className="px-3 py-2 border rounded" type="password" required />
          <div className="flex justify-end">
            <button disabled={loading} className="btn-primary px-4 py-2 rounded mt-2" type="submit">
              {loading ? "Registering..." : "Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
