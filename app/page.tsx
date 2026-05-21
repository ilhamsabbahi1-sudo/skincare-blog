import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 shadow-sm bg-white">
        <h1 className="text-2xl font-bold text-pink-600">
          🌿 Skincare Blog
        </h1>

        <div className="space-x-6">
          <Link href="/" className="hover:text-pink-500">
            Home
          </Link>

          <Link href="/blog" className="hover:text-pink-500">
            Blog
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-24 px-6">

        <h2 className="text-5xl font-bold text-gray-800 leading-tight">
          Glow Naturally ✨
        </h2>

        <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto">
          Discover skincare tips, Korean beauty secrets,
          and the best routines for healthy glowing skin.
        </p>

        <Link
          href="/blog"
          className="inline-block mt-8 bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full text-lg transition"
        >
          Explore Articles →
        </Link>
      </section>

      {/* Cards */}
      <section className="grid md:grid-cols-3 gap-8 px-10 pb-20">

        <div className="bg-white rounded-3xl shadow-md p-8 hover:scale-105 transition">
          <div className="text-5xl">💧</div>

          <h3 className="text-2xl font-bold mt-4">
            Hydration
          </h3>

          <p className="text-gray-600 mt-3">
            Learn how to keep your skin hydrated and glowing naturally.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-md p-8 hover:scale-105 transition">
          <div className="text-5xl">🌞</div>

          <h3 className="text-2xl font-bold mt-4">
            Sun Protection
          </h3>

          <p className="text-gray-600 mt-3">
            Protect your skin from UV damage with the best sunscreen habits.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-md p-8 hover:scale-105 transition">
          <div className="text-5xl">🧴</div>

          <h3 className="text-2xl font-bold mt-4">
            Daily Routine
          </h3>

          <p className="text-gray-600 mt-3">
            Build the perfect skincare routine step by step.
          </p>
        </div>

      </section>

    </main>
  );
} 