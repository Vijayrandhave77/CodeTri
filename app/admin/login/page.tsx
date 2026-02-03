"use client";

export default function AdminLogin() {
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
          <h1 className="text-3xl font-bold mb-2 text-primary-color">Codetri Admin</h1>
          <p className="subtitle text-gray-500 mb-8">
            Sign in to manage blogs, portfolio & inquiries
          </p>

          <form className="space-y-5">
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color"
            />

            <button
              type="submit"
              className="w-full py-3 bg-primary-color text-white font-semibold rounded-lg hover:opacity-90 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
