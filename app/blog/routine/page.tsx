import Link from "next/link";

export default function Routine() {
  return (
    <main className="min-h-screen bg-green-50 p-10">

      {/* Back button */}
      <Link href="/blog" className="text-sm text-gray-600">
        ← Back to Blog
      </Link>

      {/* Title */}
      <h1 className="text-4xl font-bold mt-6">🧴 Daily Routine</h1>

      <p className="mt-4 text-gray-700 text-lg">
        A good skincare routine helps your skin stay clean, healthy, and glowing every day.
      </p>

      {/* Steps box */}
      <div className="mt-8 bg-white p-6 rounded-2xl shadow">
        <h2 className="font-bold text-lg">✨ Steps:</h2>

        <ol className="list-decimal pl-5 mt-3 text-gray-600 space-y-2">
          <li>Cleanse your face</li>
          <li>Tone your skin</li>
          <li>Moisturize daily</li>
          <li>Apply sunscreen in the morning</li>
        </ol>
      </div>

    </main>
  );
} 