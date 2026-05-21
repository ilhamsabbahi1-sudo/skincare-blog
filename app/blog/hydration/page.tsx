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

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 py-12 space-y-10">

        {/* Produit 1 */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="h-48 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
            📸 Produit nettoyant
          </div>

          <h2 className="text-2xl font-bold mt-5">
            Nettoyant doux peau sensible
          </h2>

          <ul className="mt-3 text-gray-700 space-y-2">
            <li>✔ Nettoie sans irriter</li>
            <li>✔ Respecte la barrière cutanée</li>
            <li>✔ Sans parfum agressif</li>
          </ul>
        </div>

        {/* Produit 2 */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="h-48 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
            📸 Crème hydratante
          </div>

          <h2 className="text-2xl font-bold mt-5">
            Crème hydratante apaisante
          </h2>

          <ul className="mt-3 text-gray-700 space-y-2">
            <li>✔ Apaise les rougeurs</li>
            <li>✔ Hydratation longue durée</li>
            <li>✔ Texture légère et confortable</li>
          </ul>
        </div>

        {/* Produit 3 */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="h-48 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
            📸 SPF peau sensible
          </div>

          <h2 className="text-2xl font-bold mt-5">
            Protection solaire SPF 50+
          </h2>

          <ul className="mt-3 text-gray-700 space-y-2">
            <li>✔ Haute protection UVA/UVB</li>
            <li>✔ Convient aux peaux réactives</li>
            <li>✔ Fini invisible</li>
          </ul>
        </div>

      </section>

    </main>
  );
} 