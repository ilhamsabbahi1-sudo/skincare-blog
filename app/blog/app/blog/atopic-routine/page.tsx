export default function AtopicRoutine() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-pink-50 py-16 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          🧴 Routine peau atopique simple et efficace
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Une routine complète pour nettoyer, hydrater et protéger la peau atopique sensible.
        </p>
      </section>

      {/* Products */}
      <section className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">

        {/* Cleanser */}
        <div className="bg-white rounded-2xl shadow p-5 hover:scale-105 transition">
          <div className="h-40 bg-gray-100 flex items-center justify-center text-gray-400 rounded-xl">
            📸 Gel Moussant Image
          </div>

          <h2 className="text-xl font-bold mt-4">
            Bioderma Atoderm Intensive Gel Moussant
          </h2>

          <ul className="text-gray-600 mt-2 text-sm space-y-1">
            <li>✔ Nettoie sans dessécher</li>
            <li>✔ Apaise les démangeaisons</li>
            <li>✔ Respecte la peau fragile</li>
          </ul>

          <p className="mt-3 text-sm text-gray-500">
            Utilisation : matin et soir sur peau humide
          </p>

          <button className="mt-4 bg-pink-500 text-white px-4 py-2 rounded-xl w-full">
            Voir Produit
          </button>
        </div>

        {/* Moisturizer */}
        <div className="bg-white rounded-2xl shadow p-5 hover:scale-105 transition">
          <div className="h-40 bg-gray-100 flex items-center justify-center text-gray-400 rounded-xl">
            📸 Baume Image
          </div>

          <h2 className="text-xl font-bold mt-4">
            Bioderma Atoderm Intensive Baume
          </h2>

          <ul className="text-gray-600 mt-2 text-sm space-y-1">
            <li>✔ Nourrit en profondeur</li>
            <li>✔ Répare la barrière cutanée</li>
            <li>✔ Calme les irritations</li>
          </ul>

          <p className="mt-3 text-sm text-gray-500">
            Utilisation : matin et soir après nettoyage
          </p>

          <button className="mt-4 bg-pink-500 text-white px-4 py-2 rounded-xl w-full">
            Voir Produit
          </button>
        </div>

        {/* Sunscreen */}
        <div className="bg-white rounded-2xl shadow p-5 hover:scale-105 transition">
          <div className="h-40 bg-gray-100 flex items-center justify-center text-gray-400 rounded-xl">
            📸 SPF Image
          </div>

          <h2 className="text-xl font-bold mt-4">
            Bioderma Photoderm SPF 50+
          </h2>

          <ul className="text-gray-600 mt-2 text-sm space-y-1">
            <li>✔ Haute protection UVA/UVB</li>
            <li>✔ Peaux sensibles</li>
            <li>✔ Texture légère</li>
          </ul>

          <p className="mt-3 text-sm text-gray-500">
            Utilisation : chaque matin avant exposition
          </p>

          <button className="mt-4 bg-pink-500 text-white px-4 py-2 rounded-xl w-full">
            Voir Produit
          </button>
        </div>

      </section>

    </main>
  );
}  