import Link from "next/link";

export default function Sunscreen() {
  return (
    <main className="min-h-screen bg-yellow-50 p-10">

      {/* Back button */}
      <Link href="/blog" className="text-sm text-gray-600">
        ← Back to Blog
      </Link>

      {/* Title */}
      <h1 className="text-4xl font-bold mt-6">🌞 Sun Protection</h1>

      <p className="mt-4 text-gray-700 text-lg">
        Sunscreen is very important to protect your skin from UV rays, dark spots, and early aging.
      </p>

      {/* Box */}
      <div className="mt-8 bg-white p-6 rounded-2xl shadow">
        <h2 className="font-bold text-lg">💡 Tips for using sunscreen:</h2>

        <ul className="list-disc pl-5 mt-3 text-gray-600 space-y-2">
          <li>Use SPF 30 or higher</li>
          <li>Apply 15 minutes before sun exposure</li>
          <li>Reapply every 2–3 hours</li>
          <li>Don’t forget face, neck, and hands</li>
        </ul>
      </div>

    </main>
  );
} 