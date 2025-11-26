import React from "react";

const WatchTrailer = () => {
  return (
    <section className="w-full bg-neutral-950 py-10 flex flex-col items-center">
      {/* Title with film icon */}
      <h2 className="flex items-center gap-3 text-white text-3xl font-bold tracking-wide">
        <img
          src="/public/images/film 1.png"
          alt="film icon"
          className="w-8 h-8 object-contain"
        />
        WATCH TRAILER
      </h2>

      <div className="w-20 h-1 bg-red-600 mt-3 mb-6 rounded-full"></div>

      <div className="group relative w-full max-w-3xl mx-auto rounded-xl overflow-hidden">
        <img
          src="public/images/Group 98.png"
          alt="trailer thumbnail"
          className="w-full h-auto object-cover rounded-xl transition-transform duration-300 ease-in-out group-hover:scale-[1.02]"
        />

        {/* FIXED → overlay removed on hover */}
        <div className="absolute inset-0 bg-black/30 transition-opacity duration-300 group-hover:bg-transparent"></div>

        <button
          aria-label="Play trailer"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10
                     w-20 h-20 rounded-full border-2 border-red-600
                     bg-red-600/20 flex items-center justify-center
                     transition-all duration-300 transform
                     group-hover:bg-red-600 group-hover:scale-110"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-10 h-10 text-white transition-colors duration-200"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default WatchTrailer;
