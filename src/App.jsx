
import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import PokemonCard from './components/PokemonCard'
import Loading from './components/Loading'
import { buscarPokemon } from './services/api'

export default function App() {
  const [busca, setBusca] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarPokemonInicial() {
      setLoading(true)
      try {
        const resultado = await buscarPokemon('pikachu')
        setPokemon(resultado)
      } catch (error) {
        setErro(error.message)
      } finally {
        setLoading(false)
      }
    }

    carregarPokemonInicial()
  }, [])

  async function pesquisar(e) {
    e.preventDefault()
    if (!busca.trim()) return

    setLoading(true)
    setErro('')
    setPokemon(null)

    try {
      const resultado = await buscarPokemon(busca)
      setPokemon(resultado)
    } catch (error) {
      setErro(error.message)
    } finally {
      setLoading(false)
    }
  }

  function limpar() {
    setBusca('')
    setPokemon(null)
    setErro('')
  }

  return (
    <main className="min-h-screen bg-gray-950 px-5 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-black text-yellow-400">
          PokéBusca
        </h1>

        <p className="text-gray-400 mt-3 mb-10">
          Encontre informações sobre seus Pokémon favoritos.
        </p>

        <SearchBar
          busca={busca}
          setBusca={setBusca}
          pesquisar={pesquisar}
        />

        {loading && <Loading />}

        {erro && (
          <div className="mt-10 bg-gray-800 border border-red-500 rounded-2xl p-8 max-w-lg mx-auto">
            <h2 className="text-2xl font-bold text-red-400">
              Pokémon não encontrado!
            </h2>

            <p className="text-gray-300 mt-3">
              Não encontramos esse Pokémon. Verifique o nome e tente novamente.
            </p>

            <button
              onClick={limpar}
              className="mt-5 bg-yellow-400 text-gray-950 px-6 py-3 rounded-xl font-bold hover:bg-yellow-300"
            >
              Limpar busca
            </button>
          </div>
        )}

        {pokemon && (
          <PokemonCard pokemon={pokemon} limpar={limpar} />
        )}
      </div>
    </main>
  )
}
