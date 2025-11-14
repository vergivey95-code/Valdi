import { useState, useMemo } from 'react'
import './App.css'

const animeData = [
  { id: 1, title: 'Demon Slayer', category: 'Action', color: 'from-red-500 to-orange-500', rating: 9.5 },
  { id: 2, title: 'Your Name', category: 'Romance', color: 'from-pink-500 to-purple-500', rating: 9.8 },
  { id: 3, title: 'Attack on Titan', category: 'Action', color: 'from-gray-700 to-red-600', rating: 9.7 },
  { id: 4, title: 'Spirited Away', category: 'Fantasy', color: 'from-green-400 to-blue-500', rating: 9.9 },
  { id: 5, title: 'My Hero Academia', category: 'Action', color: 'from-blue-500 to-green-500', rating: 9.2 },
  { id: 6, title: 'Weathering With You', category: 'Romance', color: 'from-sky-400 to-blue-600', rating: 9.4 },
  { id: 7, title: 'Steins;Gate', category: 'Sci-Fi', color: 'from-purple-600 to-pink-600', rating: 9.6 },
  { id: 8, title: 'Howl\'s Moving Castle', category: 'Fantasy', color: 'from-amber-400 to-orange-600', rating: 9.5 },
  { id: 9, title: 'Jujutsu Kaisen', category: 'Action', color: 'from-indigo-600 to-purple-700', rating: 9.3 },
  { id: 10, title: 'A Silent Voice', category: 'Romance', color: 'from-rose-400 to-pink-600', rating: 9.7 },
  { id: 11, title: 'Cowboy Bebop', category: 'Sci-Fi', color: 'from-yellow-500 to-red-600', rating: 9.4 },
  { id: 12, title: 'Princess Mononoke', category: 'Fantasy', color: 'from-emerald-500 to-teal-600', rating: 9.6 },
  { id: 13, title: 'One Punch Man', category: 'Action', color: 'from-yellow-400 to-red-500', rating: 9.1 },
  { id: 14, title: 'Violet Evergarden', category: 'Romance', color: 'from-violet-400 to-purple-600', rating: 9.5 },
  { id: 15, title: 'Ghost in the Shell', category: 'Sci-Fi', color: 'from-cyan-500 to-blue-700', rating: 9.3 },
  { id: 16, title: 'Naruto', category: 'Action', color: 'from-orange-500 to-yellow-600', rating: 9.0 },
  { id: 17, title: 'Sword Art Online', category: 'Sci-Fi', color: 'from-blue-600 to-indigo-700', rating: 8.9 },
  { id: 18, title: 'Fullmetal Alchemist', category: 'Action', color: 'from-red-700 to-yellow-600', rating: 9.8 },
]

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAnime, setSelectedAnime] = useState(null)

  const categories = ['All', 'Action', 'Romance', 'Fantasy', 'Sci-Fi']

  const filteredAnime = useMemo(() => {
    return animeData.filter(anime => {
      const matchesCategory = selectedCategory === 'All' || anime.category === selectedCategory
      const matchesSearch = anime.title.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-md border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                Anime Gallery
              </h1>
              <p className="text-gray-300 mt-1">Koleksi Anime Terbaik & Terkeren</p>
            </div>
            
            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Cari anime..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-80 px-4 py-2 pl-10 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
              <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 scale-105'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="text-center mt-6">
          <p className="text-gray-300">
            Menampilkan <span className="text-purple-400 font-bold">{filteredAnime.length}</span> anime
          </p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAnime.map((anime, index) => (
            <div
              key={anime.id}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => setSelectedAnime(anime)}
            >
              {/* Anime Card */}
              <div className={`aspect-[3/4] bg-gradient-to-br ${anime.color} relative`}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  {/* Category Badge */}
                  <div className="flex justify-end">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs font-semibold text-white border border-white/20">
                      {anime.category}
                    </span>
                  </div>

                  {/* Title & Rating */}
                  <div className="transform group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
                      {anime.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(anime.rating / 2) ? 'text-yellow-400' : 'text-gray-400'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-white font-bold text-sm">{anime.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredAnime.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">😢</div>
            <h3 className="text-2xl font-bold text-white mb-2">Tidak ada anime ditemukan</h3>
            <p className="text-gray-400">Coba kata kunci atau kategori lain</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedAnime && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedAnime(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedAnime(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid md:grid-cols-2 gap-6 p-8">
              {/* Image */}
              <div className={`aspect-[3/4] bg-gradient-to-br ${selectedAnime.color} rounded-xl relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
              </div>

              {/* Details */}
              <div className="flex flex-col justify-center">
                <span className="inline-block px-4 py-1 bg-purple-500/20 border border-purple-500/50 rounded-full text-sm font-semibold text-purple-300 mb-4 w-fit">
                  {selectedAnime.category}
                </span>
                <h2 className="text-4xl font-bold text-white mb-4">
                  {selectedAnime.title}
                </h2>
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-6 h-6 ${i < Math.floor(selectedAnime.rating / 2) ? 'text-yellow-400' : 'text-gray-600'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-white font-bold text-xl">{selectedAnime.rating}/10</span>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Ini adalah salah satu anime terbaik dalam kategori {selectedAnime.category}. 
                  Dengan rating {selectedAnime.rating}, anime ini sangat direkomendasikan untuk ditonton!
                </p>
                <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                  Tonton Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
