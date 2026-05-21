import Link from "next/link";

export default function Blog() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">📝 Blog</h1>

      <ul className="mt-6 space-y-3">

        <li>
          <Link href="/blog/hydration" className="text-blue-600">
            💧 Hydration Tips
          </Link>
        </li>

        <li>
          <Link href="/blog/sunscreen" className="text-blue-600">
            🌞 Sunscreen Guide
          </Link>
        </li>

        <li>
          <Link href="/blog/routine" className="text-blue-600">
            🧴 Daily Routine
          </Link>
        </li>

      </ul>
    </main>
  );
} 