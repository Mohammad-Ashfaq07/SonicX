import React, { useEffect, useRef } from "react";

const Card = ({ song,activeSong,setActiveSong }) => {
  const audioRef=useRef(null);
  useEffect(()=>{
    if(activeSong!==song.id&& audioRef.current)
    {
      audioRef.current.pause()
    }
  },[activeSong,song.id])
  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden w-60">
      {/* Song cover */}
      <img
        src={song.songcover}
        alt={song.songname}
        className="w-full h-40 object-cover"
      />
      {/* Info */}
      <div className="p-3">
        <h3 className="text-white font-bold truncate">{song.songname}</h3>
        <p className="text-gray-400 text-sm">{song.artist}</p>
        <p className="text-xs text-gray-500">{song.language}</p>

        {/* Audio player if URL exists */}
        {song.url && (
          <audio ref={audioRef} controls className="w-full mt-2" onPlay={()=>setActiveSong(song.id)}>
            <source src={song.url} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        )}
      </div>
    </div>
  );
};

export default Card;
