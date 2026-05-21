import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-pink-600">
          🌿 SkinCare Guide
        </h1>

        <div className="space-x-6">
          <Link href="/" className="hover:text-pink-500">Home</Link>
          <Link href="/blog" className="hover:text-pink-500">Blog</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-28 px-6">
        <h2 className="text-5xl font-bold text-gray-800">
          Glow Your Skin ✨
        </h2>

        <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
          Learn skincare routines, Korean beauty secrets, and tips for sensitive skin.
        </p>

        <Link
          href="/blog"
          className="inline-block mt-8 bg-pink-500 text-white px-8 py-4 rounded-full hover:bg-pink-600 transition"
        >
          Start Reading →
        </Link>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6 px-10 pb-20">

        <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition">
          <h3 className="text-xl font-bold">💧 Hydration</h3>
          <p className="text-gray-600 mt-2">Keep your skin healthy and glowing.</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition">
          <h3 className="text-xl font-bold">🌞 Sun Protection</h3>
          <p className="text-gray-600 mt-2">Protect your skin from UV damage.</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition">
          <h3 className="text-xl font-bold">🧴 Routine</h3>
          <p className="text-gray-600 mt-2">Build your perfect skincare routine.</p>
        </div>

      </section>

    </main>
  );
} 