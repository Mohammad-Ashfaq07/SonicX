import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Search from "./pages/Search";
import Favourites from "./pages/Favourites";
import About from "./pages/About";

import { MusicProvider } from "./context/MusicContext"; // ⬅️ new import


const App = () => {
  return (
    <div className="app-container">
      <header className="app-header">
        {/* <h1>My Music Player</h1> */}
      </header>
      <main>
        {/* <MusicProvider> */}
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} /> {/* default page */}
            <Route path="search" element={<Search />} />
            <Route path="favorites" element={<Favourites />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
        {/* </MusicProvider> */}
      </main>
    </div>
  );
};

export default App;
