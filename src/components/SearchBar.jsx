export default function SearchBar({ busca, setBusca, pesquisar }) {
  return (
    <form onSubmit={pesquisar} className="flex flex-col sm:flex-row gap-3 w-full max-w-lg mx-auto">
      <input
        type="text"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Digite o nome ou ID do Pokémon..."
        className="flex-1 px-5 py-3 rounded-xl bg-gray-800 text-white border border-gray-700 outline-none focus:border-yellow-400"
      />

      <button
        type="submit"
        className="px-6 py-3 rounded-xl bg-yellow-400 text-gray-950 font-bold hover:bg-yellow-300 transition"
      >
        Buscar
      </button>
    </form>
  )
}