"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminRegister() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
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
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      router.push("/admin/login");
    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-sky-50 px-4 py-8">
      <div className="w-full max-w-5xl bg-white rounded-[2rem] shadow-2xl overflow-hidden grid md:grid-cols-2 border border-sky-100">
        <div className="hidden md:block relative">
          <img
            src="/img/signup.webp"
            alt="Admin Register"
            className="w-full h-full object-cover"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-t from-[#064268]/90 via-[#064268]/40 to-transparent flex items-end p-12">
            <div>
              <h2 className="text-white text-4xl font-bold tracking-wide mb-2">
                Join Us
              </h2>
              <p className="text-sky-100 text-lg">
                Create an admin account to manage the platform.
              </p>
            </div>
          </div> */}
        </div>

        <div className="p-10 md:p-10 flex flex-col justify-center relative">
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100 rounded-bl-[100px] -z-10 opacity-50"></div>

          <div className="mb-10">
            <h1 className="text-3xl font-bold text-[#064268]">Create Account</h1>
            <p className="text-slate-500 mt-2">Register a new admin account</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-[#064268] mb-2 ml-4">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                onChange={handleChange}
                className="w-full h-12 rounded-[10px] px-6 text-sm text-slate-900 border border-slate-200 bg-slate-50 outline-none focus:bg-white focus:ring-2 focus:ring-[#4DB7FF] focus:border-transparent transition-all"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#064268] mb-2 ml-4">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                onChange={handleChange}
                className="w-full h-12 rounded-[10px] px-6 text-sm text-slate-900 border border-slate-200 bg-slate-50 outline-none focus:bg-white focus:ring-2 focus:ring-[#4DB7FF] focus:border-transparent transition-all"
                placeholder="admin@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#064268] mb-2 ml-4">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                onChange={handleChange}
                className="w-full h-12 rounded-[10px] px-6 text-sm text-slate-900 border border-slate-200 bg-slate-50 outline-none focus:bg-white focus:ring-2 focus:ring-[#4DB7FF] focus:border-transparent transition-all"
                placeholder="Create strong password"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 text-sm px-6 py-3 rounded-full border border-red-100">
                {error}
              </div>
            )}

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-[#4DB7FF] to-[#064268] text-white font-bold rounded-full uppercase tracking-wide text-sm hover:shadow-lg hover:shadow-[#4DB7FF]/30 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {loading ? "Creating..." : "Register"}
              </button>

              <div className="text-center mt-6">
                <p className="text-sm text-slate-500">
                  Already have an account?{" "}
                  <Link
                    href="/admin/login"
                    className="font-semibold text-[#4DB7FF] hover:text-[#064268] transition-colors"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
