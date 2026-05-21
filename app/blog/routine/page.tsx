export default function Routine() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold">🧴 Daily Skincare Routine</h1>

      <p className="mt-6 text-gray-600">
        A good skincare routine helps keep your skin healthy and glowing.
      </p>

      <h2 className="text-2xl font-semibold mt-8">Morning</h2>
      <ul className="list-disc ml-6 text-gray-700 mt-2">
        <li>Cleanser</li>
        <li>Moisturizer</li>
        <li>Sunscreen</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6">Night</h2>
      <ul className="list-disc ml-6 text-gray-700 mt-2">
        <li>Cleanser</li>
        <li>Serum</li>
        <li>Moisturizer</li>
      </ul>
    </main>
  );
} 