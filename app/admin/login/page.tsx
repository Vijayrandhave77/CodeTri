"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLogin() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // Login successful → redirect
      router.push("/admin/dashboard");
      router.refresh();

    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <section className="admin-login min-h-screen flex items-center justify-center bg-light-color">
      <div className="login-card max-w-5xl w-full grid md:grid-cols-2 rounded-xl overflow-hidden shadow-lg">

        {/* LEFT IMAGE */}
        <div className="login-image hidden md:block">
          <img
            src="/img/Login.jpeg"
            alt="Admin"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="login-form p-12 flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-2 text-primary-color">
            Codetri Admin
          </h1>
          <p className="subtitle text-gray-500 mb-8">
            Sign in to manage blogs, portfolio & inquiries
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color"
            />

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary-color text-white font-semibold rounded-lg hover:opacity-90 transition"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
            {/* <p>Don't have an account <Link href="/admin/register">Register</Link></p> */}
          </form>
        </div>
      </div>
    </section>
  );
}
