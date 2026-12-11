const API_URL = 'https://pokeapi.co/api/v2/pokemon/'

export async function buscarPokemon(nome) {
  const resposta = await fetch(`${API_URL}${nome.toLowerCase().trim()}`)

  if (!resposta.ok) {
    throw new Error(
      resposta.status === 404
        ? 'Pokemon não encontrado'
        : 'Erro ao conectar com a API'
    )
  }

  const dados = await resposta.json()

  return {
    id: dados.id,
    nome: dados.name,
    imagem: dados.sprites.other['official-artwork'].front_default,
    tipos: dados.types.map((tipo) => tipo.type.name),
    altura: dados.height / 10,
    peso: dados.weight / 10,
  }
}