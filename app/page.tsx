import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-100 text-gray-800">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-pink-600">
          🌿 Skincare Blog
        </h1>

        <div className="flex gap-6 font-medium">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-28 px-6">
        <h2 className="text-6xl font-extrabold leading-tight">
          Glow Naturally ✨
        </h2>

        <p className="mt-5 text-lg text-gray-500 max-w-2xl mx-auto">
          Your personal skincare guide for healthy, glowing and beautiful skin 🌸
        </p>

        <Link
          href="/blog"
          className="mt-10 inline-block bg-pink-500 text-white px-8 py-3 rounded-full shadow-lg hover:bg-pink-600 transition"
        >
          Explore Articles →
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6 pb-24">

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          <h3 className="text-xl font-bold mb-2">💧 Hydration</h3>
          <p className="text-gray-500">
            Keep your skin hydrated with water and moisturizer daily.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          <h3 className="text-xl font-bold mb-2">🌞 Sun Protection</h3>
          <p className="text-gray-500">
            Always protect your skin from UV damage using sunscreen.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          <h3 className="text-xl font-bold mb-2">🧴 Routine</h3>
          <p className="text-gray-500">
            Cleanse, tone, and moisturize for perfect skin.
          </p>
        </div>

      </section>

    </main>
  );
} 