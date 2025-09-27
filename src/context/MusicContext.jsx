import React, { createContext, useState, useEffect } from "react";

export const MusicContext = createContext();

export const MusicProvider = ({ children }) => {
  const [songs, setSongs] = useState([]);
  const [activeSong, setActiveSong] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch songs (with delay)
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await fetch("http://localhost:3000/songs");
        const data = await res.json();
        console.log("Fetched songs:", data);
        setSongs(data);
      } catch (err) {
        console.error("Error fetching songs:", err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchSongs, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MusicContext.Provider
      value={{ songs, setSongs, activeSong, setActiveSong, loading }}
    >
      {children}
    </MusicContext.Provider>
  );
};
