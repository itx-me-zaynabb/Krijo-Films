import React from "react";

// Cast array
const castList = [
  { img: "/images/Ellipse 14.png", name: "Aurela Goçe" },
  { img: "/images/Ellipse 15.png", name: "Delvis Myrta" },
  { img: "/images/Ellipse 16.png", name: "Margent Cauchi" },
  { img: "/images/Ellipse 17.png", name: "Fjoralba Ponari" },
];

// Buttons array
const movieButtons = [
  {
    text: "WATCH NOW",
    bg: "bg-red-500 text-white",
    shadow: "shadow-[0_0_20px_red]",
  },
  {
    text: "WATCH TRAILER",
    bg: "bg-gray-300 text-black hover:bg-gray-400",
    shadow: "",
  },
];

const MoviesLoader = () => {
  return (
    <section id="featured" className="movie-detail bg-black px-4 py-8">
      <div className="movie-container w-full mx-auto lg:flex gap-12 items-start">
        {/* LEFT SIDE */}
        <div className="poster flex-shrink-0 w-full max-w-sm mx-auto lg:mx-0">
          <img
            src="/images/poster.png"
            alt="Movie Poster"
            className="w-full rounded-lg shadow-lg"
          />

          {/* Buttons */}
          <div className="buttons flex gap-3 mt-4 justify-center lg:justify-start">
            {movieButtons.map((btn, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-md transition ${btn.bg} ${btn.shadow}`}
              >
                {btn.text}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="movie-info mt-8 lg:mt-0 flex-1 w-full">
          <h2 className="text-2xl lg:text-3xl font-bold text-white">
            Luli & Goni Lemes — Destination: Albania!
          </h2>

          <p className="text-white mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <hr className="my-6 border-white" />

          <div className="flex items-center justify-between flex-wrap gap-3">
            <span className="text-yellow-400 text-lg">★★★★☆</span>

            <p className="text-sm text-white flex items-center gap-2">
              PG 13+ | 2hr 2min | Comedy / Family / Travel | 2025
            </p>
          </div>

          <hr className="my-6 border-white" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Details</h3>
              <div className="h-1 w-16 bg-red-700 mt-2 mb-4"></div>
              <div className="text-white">
                <p>
                  <strong>Producer:</strong> Klodiana Brahimaj
                </p>
                <p>
                  <strong>Music:</strong> Edis Lika
                </p>
                <p>
                  <strong>Director of Photography:</strong> Spiro Nino
                </p>
                <p>
                  <strong>Editing:</strong> Adrian Halili
                </p>
                <p>
                  <strong>Costume Design:</strong> Disanida Lika
                </p>
                <p>
                  <strong>Status:</strong> Awaiting updated trailer
                </p>
                <p>
                  <strong>Languages:</strong> English / Arabic / Spanish
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white">Cast</h3>
              <div className="h-1 w-16 bg-red-700 mt-2 mb-4"></div>

              <div className="flex items-center gap-6 overflow-x-auto pb-2">
                {castList.map((c, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <img
                      src={c.img}
                      alt={c.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-red-600"
                    />
                    <span className="text-xs mt-2 text-white text-center">
                      {c.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <hr className="my-6 border-white-700" />

          <div>
            <h3 className="text-lg font-semibold text-white">Storyline</h3>
            <div className="h-1 w-16 bg-red-700 mt-2 mb-4"></div>

            <p className="text-white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua...
            </p>
          </div>
        </div>
      </div>

      <hr className="mt-8 border-white" />
    </section>
  );
};

export default MoviesLoader;
