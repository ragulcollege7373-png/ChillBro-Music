import { Play, Music } from 'lucide-react';
import { playlists, songs } from '../../data/mockData';
import { Song } from '../../types/music';

interface HomeViewProps {
  onPlaySong: (song: Song) => void;
}

export function HomeView({ onPlaySong }: HomeViewProps) {
  const tamilSongs = songs.filter(song => song.genre === 'Tamil');
  const recentlyPlayed = tamilSongs.slice(0, 6);
  const topCharts = tamilSongs.slice(0, 8);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-8 border border-purple-500/30">
        <div className="flex items-center gap-4 mb-4">
          <Music className="text-green-400" size={48} />
          <div>
            <h1 className="text-5xl font-bold text-white mb-2">Welcome to ChillBro 🎧</h1>
            <p className="text-gray-300 text-lg">Your ultimate Tamil music streaming platform - 100% Free!</p>
          </div>
        </div>
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => onPlaySong(tamilSongs[0])}
            className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full transition-all flex items-center gap-2"
          >
            <Play size={20} fill="white" />
            Play Now
          </button>
          <button className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full transition-all border border-white/30">
            Browse All
          </button>
        </div>
      </section>

      {/* Instructions */}
      <section className="bg-blue-900/30 rounded-xl p-6 border border-blue-500/30">
        <h2 className="text-2xl font-bold text-white mb-4">🎵 How to Use ChillBro</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white/5 p-4 rounded-lg">
            <div className="text-3xl mb-2">1️⃣</div>
            <h3 className="font-bold text-white mb-2">Choose a Song</h3>
            <p className="text-gray-400 text-sm">Click on any song card below to select it</p>
          </div>
          <div className="bg-white/5 p-4 rounded-lg">
            <div className="text-3xl mb-2">2️⃣</div>
            <h3 className="font-bold text-white mb-2">Press Play</h3>
            <p className="text-gray-400 text-sm">Click the green play button to start music</p>
          </div>
          <div className="bg-white/5 p-4 rounded-lg">
            <div className="text-3xl mb-2">3️⃣</div>
            <h3 className="font-bold text-white mb-2">Enjoy Features</h3>
            <p className="text-gray-400 text-sm">Use sleep timer, lyrics, equalizer & more!</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-2">
          🔥 Tamil Hits Collection
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {recentlyPlayed.map((song) => (
            <div
              key={song.id}
              className="bg-gray-800/40 hover:bg-gray-800/60 rounded-lg p-4 cursor-pointer transition-all group"
              onClick={() => onPlaySong(song)}
            >
              <div className="relative mb-4">
                <img
                  src={song.coverArt}
                  alt={song.title}
                  className="w-full aspect-square object-cover rounded-md"
                />
                <button className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                  <Play size={20} className="text-black ml-0.5" fill="black" />
                </button>
              </div>
              <h3 className="text-white font-semibold truncate text-sm">{song.title}</h3>
              <p className="text-gray-400 text-xs truncate">{song.artist}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-white mb-4">🎸 Your Playlists</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="bg-gray-800/40 hover:bg-gray-800/60 rounded-lg p-4 cursor-pointer transition-all group"
              onClick={() => onPlaySong(playlist.songs[0])}
            >
              <div className="relative mb-4">
                <img
                  src={playlist.coverArt}
                  alt={playlist.name}
                  className="w-full aspect-square object-cover rounded-md"
                />
                <button className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                  <Play size={20} className="text-black ml-0.5" fill="black" />
                </button>
              </div>
              <h3 className="text-white font-semibold truncate">{playlist.name}</h3>
              <p className="text-gray-400 text-sm truncate">{playlist.songs.length} songs</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-white mb-4">📊 Top Tamil Charts</h2>
        <div className="bg-gray-800/20 rounded-xl p-4">
          <div className="grid grid-cols-1 gap-2">
            {topCharts.map((song, index) => (
              <div
                key={song.id}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-800/40 cursor-pointer group"
                onClick={() => onPlaySong(song)}
              >
                <span className="text-2xl font-bold text-green-500 w-8">#{index + 1}</span>
                <img
                  src={song.coverArt}
                  alt={song.title}
                  className="w-14 h-14 rounded-md"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold truncate">{song.title}</h3>
                  <p className="text-gray-400 text-sm truncate">{song.artist}</p>
                </div>
                <span className="text-gray-500 text-sm">{(song.plays / 1000000).toFixed(0)}M plays</span>
                <button className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play size={20} className="text-black ml-0.5" fill="black" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
