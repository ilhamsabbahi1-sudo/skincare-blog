export default function PeauSensible() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-pink-50 py-16 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          🌸 Routine peau sensible
        </h1>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Découvrez les meilleurs soins pour apaiser, hydrater et protéger les peaux sensibles.
        </p>
      </section>

      {/* Products */}
      <section className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">

        {/* Produit 1 */}
        <div className="bg-white rounded-2xl shadow p-5 hover:scale-105 transition">
          <img
            src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop"
            alt="Cleanser"
            className="rounded-xl h-56 w-full object-cover"
          />

          <h2 className="text-xl font-bold mt-4">
            Nettoyant doux peau sensible
          </h2>

          <ul className="mt-3 text-gray-700 space-y-1 text-sm">
            <li>✔ Nettoie sans irriter</li>
            <li>✔ Respecte la peau sensible</li>
            <li>✔ Sans parfum agressif</li>
          </ul>

          <button className="mt-5 bg-pink-500 text-white px-4 py-2 rounded-xl w-full">
            Voir produit
          </button>
        </div>

        {/* Produit 2 */}
        <div className="bg-white rounded-2xl shadow p-5 hover:scale-105 transition">
          <img
            src="https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=1200&auto=format&fit=crop"
            alt="Moisturizer"
            className="rounded-xl h-56 w-full object-cover"
          />

          <h2 className="text-xl font-bold mt-4">
            Crème hydratante apaisante
          </h2>

          <ul className="mt-3 text-gray-700 space-y-1 text-sm">
            <li>✔ Apaise les rougeurs</li>
            <li>✔ Hydratation intense</li>
            <li>✔ Texture légère</li>
          </ul>

          <button className="mt-5 bg-pink-500 text-white px-4 py-2 rounded-xl w-full">
            Voir produit
          </button>
        </div>

        {/* Produit 3 */}
        <div className="bg-white rounded-2xl shadow p-5 hover:scale-105 transition">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200&auto=format&fit=crop"
            alt="Sunscreen"
            className="rounded-xl h-56 w-full object-cover"
          />

          <h2 className="text-xl font-bold mt-4">
            SPF 50+ peau sensible
          </h2>

          <ul className="mt-3 text-gray-700 space-y-1 text-sm">
            <li>✔ Haute protection UV</li>
            <li>✔ Convient aux peaux réactives</li>
            <li>✔ Invisible sur la peau</li>
          </ul>

          <button className="mt-5 bg-pink-500 text-white px-4 py-2 rounded-xl w-full">
            Voir produit
          </button>
        </div>

      </section>

    </main>
  );
} 