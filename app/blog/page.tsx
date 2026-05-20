import Link from "next/link";

export default function Blog() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-pink-50">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-pink-600">
          📝 Blog
        </h1>

        <Link href="/" className="font-medium">
          Home
        </Link>
      </nav>

      {/* Title */}
      <section className="text-center py-16">
        <h2 className="text-4xl font-extrabold">
          Latest Skincare Articles ✨
        </h2>
        <p className="text-gray-500 mt-3">
          Tips & routines for glowing skin 🌸
        </p>
      </section>

      {/* Cards */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6 pb-20">

        <Link href="/blog/hydration" className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          💧 <h3 className="font-bold mt-2">Hydration Tips</h3>
          <p className="text-gray-500 text-sm mt-1">Stay hydrated for glowing skin</p>
        </Link>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          🌞 <h3 className="font-bold mt-2">Sun Protection</h3>
          <p className="text-gray-500 text-sm mt-1">Protect your skin from UV</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          🧴 <h3 className="font-bold mt-2">Daily Routine</h3>
          <p className="text-gray-500 text-sm mt-1">Perfect skincare steps</p>
        </div>

      </section>

    </main>
  );
} 