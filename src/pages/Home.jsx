import React, { useState, useEffect, useContext } from "react";
import Card from "../components/Card";
import { MusicContext } from "../context/MusicContext"; // ⬅️ new

const Home = () => {
  const { songs, activeSong, setActiveSong, loading } = useContext(MusicContext);
  const [showText, setShowText] = useState(true);

  // Hide splash after 1s
  useEffect(() => {
    const timer = setTimeout(() => setShowText(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center overflow-y-auto"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/1287065554/photo/sound-wave.jpg?s=612x612&w=0&k=20&c=bIVW0M7Ii8R_kcPtz5mMfj--fXSrxJKcKxVi7rlxF1M=')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Splash Welcome */}
      {showText && (
        <div className="absolute inset-0 flex items-center justify-center z-50">
          <h1 className="text-cyan-500 text-7xl font-bold animate-pulse">
            Welcome to SonicX
          </h1>
        </div>
      )}

      {/* Loader */}
      {loading && !showText && (
        <div className="absolute inset-0 flex items-center justify-center z-50">
          <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Songs List */}
      {!loading && (
        <div className="relative z-10 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {songs
            .filter((song) => song.songname && song.songcover)
            .map((song) => (
              <Card
                key={song.id}
                song={song}
                activeSong={activeSong}
                setActiveSong={setActiveSong}
              />
            ))}
        </div>
      )}
    </div>
  );
};

export default Home;
