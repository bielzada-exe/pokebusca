export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center mt-12">
      <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>

      <p className="text-white mt-4 font-semibold">
        Procurando Pokémon...
      </p>
    </div>
  )
}