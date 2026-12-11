export default function PokemonCard({ pokemon, limpar }) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-3xl p-8 max-w-sm mx-auto mt-10 text-center shadow-xl">
      <span className="text-gray-400 font-bold">
        #{String(pokemon.id).padStart(3, '0')}
      </span>

      <img
        src={pokemon.imagem}
        alt={pokemon.nome}
        className="w-56 h-56 object-contain mx-auto"
      />

      <h2 className="text-3xl font-bold text-white capitalize mt-3">
        {pokemon.nome}
      </h2>

      <div className="flex justify-center gap-2 mt-4">
        {pokemon.tipos.map((tipo) => (
          <span
            key={tipo}
            className="bg-yellow-400 text-gray-950 px-4 py-2 rounded-full font-bold capitalize"
          >
            {tipo}
          </span>
        ))}
      </div>

      <div className="flex justify-around text-white mt-6">
        <p>Altura: {pokemon.altura} m</p>
        <p>Peso: {pokemon.peso} kg</p>
      </div>

      <button
        onClick={limpar}
        className="mt-7 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-bold transition"
      >
        Limpar busca
      </button>
    </div>
  )
}