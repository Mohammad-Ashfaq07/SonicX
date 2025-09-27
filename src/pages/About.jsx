// src/pages/About.jsx
import React from "react";

const About = () => {
  return (
    <div className="px-6 py-10 max-w-full bg-cyan-400">
      {/* App Title */}
      <h1 className="text-3xl font-bold white mb-6">
        About This Music Player 🎶
      </h1>

      {/* App Introduction */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Introduction</h2>
        <p className="text-black leading-relaxed">
          This is a simple music player built with React. It allows users to
          explore songs, search for tracks, and manage their favorites.
        </p>
      </section>

      {/* Features */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Features</h2>
        <ul className="list-disc pl-6 space-y-2 text-black">
          <li>🎵 Play and explore music</li>
          <li>🔍 Search your favorite tracks (soon in v.2.0)</li>
          <li>❤️ Save favorites for quick access (soon in v.2.0)</li>
          <li>📱 Responsive design for all devices</li>
        </ul>
      </section>

      {/* Developer Info */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Developer</h2>
        <p className=" mb-3">
          Hi, I'm <strong className="text-white">SHAIK MOHAMMAD ASHFAQ</strong> . I'm
          passionate about web development and music. This app was built as a
          fun project to practice React.
        </p>
        <p className="  ">
          Connect with me:{" "}
          <a
            href="https://github.com/Mohammad-Ashfaq07"
            target="_blank"
            rel="noreferrer"
            className="text-white hover:underline"
          >
            GitHub
          </a>{" "}
          |{" "}
          <a
            href="https://linkedin.com/in/mohammad-ashfaq-shaik-1497b22a8/"
            target="_blank"
            rel="noreferrer"
            className="text-white hover:underline"
          >
            LinkedIn
          </a>
        </p>
      </section>

      {/* Acknowledgments */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Acknowledgments</h2>
        <p className="">
          Special thanks to open-source tools and APIs that made this project
          possible.
        </p>
      </section>
    </div>
  );
};

export default About;
