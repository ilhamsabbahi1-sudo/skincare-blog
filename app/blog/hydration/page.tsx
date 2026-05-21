export default function PeauSensible() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-pink-50 py-16 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          🌸 Routine peau sensible
        </h1>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Découvrez les meilleurs produits Bioderma pour les peaux sensibles et atopiques.
        </p>
      </section>

      {/* Products */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">

        {/* Product 1 */}
        <div className="bg-white rounded-2xl shadow-lg p-5 hover:scale-105 transition">

          <img
            src="https://m.media-amazon.com/images/I/61A0g9mKk-L._AC_SL1500_.jpg"
            alt="Bioderma Atoderm Intensive Gel Moussant"
            className="rounded-xl h-64 w-full object-contain bg-white"
          />

          <h2 className="text-xl font-bold mt-4">
            Bioderma Atoderm Intensive Gel Moussant
          </h2>

          <ul className="mt-3 text-gray-700 text-sm space-y-2">
            <li>✔ Nettoie sans dessécher</li>
            <li>✔ Apaise les démangeaisons</li>
            <li>✔ Respecte la peau fragile</li>
          </ul>

          <button className="mt-5 bg-pink-500 text-white px-4 py-3 rounded-xl w-full">
            Voir Produit
          </button>
        </div>

        {/* Product 2 */}
        <div className="bg-white rounded-2xl shadow-lg p-5 hover:scale-105 transition">

          <img
            src="https://m.media-amazon.com/images/I/71tV8m8Kk-L._AC_SL1500_.jpg"
            alt="Bioderma Atoderm Intensive Baume"
            className="rounded-xl h-64 w-full object-contain bg-white"
          />

          <h2 className="text-xl font-bold mt-4">
            Bioderma Atoderm Intensive Baume
          </h2>

          <ul className="mt-3 text-gray-700 text-sm space-y-2">
            <li>✔ Nourrit en profondeur</li>
            <li>✔ Répare la barrière cutanée</li>
            <li>✔ Calme les irritations</li>
          </ul>

          <button className="mt-5 bg-pink-500 text-white px-4 py-3 rounded-xl w-full">
            Voir Produit
          </button>
        </div>

        {/* Product 3 */}
        <div className="bg-white rounded-2xl shadow-lg p-5 hover:scale-105 transition">

          <img
            src="https://m.media-amazon.com/images/I/61XK0pC2DkL._AC_SL1500_.jpg"
            alt="Bioderma Photoderm SPF 50+"
            className="rounded-xl h-64 w-full object-contain bg-white"
          />

          <h2 className="text-xl font-bold mt-4">
            Bioderma Photoderm SPF 50+
          </h2>

          <ul className="mt-3 text-gray-700 text-sm space-y-2">
            <li>✔ Haute protection UVA/UVB</li>
            <li>✔ Convient aux peaux sensibles</li>
            <li>✔ Texture légère</li>
          </ul>

          <button className="mt-5 bg-pink-500 text-white px-4 py-3 rounded-xl w-full">
            Voir Produit
          </button>
        </div>

      </section>

    </main>
  );
} 