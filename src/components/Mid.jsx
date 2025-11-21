import React from "react";

const Mid = () => {
  return (
    <div className="relative min-h-screen w-full">
      {/* Overlay content */}
      <div className="relative z-10 flex flex-col justify-center min-h-screen px-8 max-w-2xl text-left">
        <p className="text-white text-sm mb-2">Popular</p>
        <h2 className="text-white text-3xl font-bold mb-2">
          Luli & Goni Lames -
        </h2>
        <h4 className="text-white text-xl font-bold mb-2">
          Destination: Albania!
        </h4>

        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-4">
          <span className="text-red-600 text-lg">Rating | ★★★★☆</span>
          <p className="text-white text-sm sm:ml-4">
            2025 | Comedy / Family / Travel
          </p>
        </div>

        <p className="text-white text-lg mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor.
        </p>
        <div className="flex gap-4 mt-4">
          <button className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">
            WATCH NOW
          </button>
          <button className="px-6 py-2 border border-white text-white rounded-md hover:bg-white hover:text-black transition">
            WATCH TRAILER
          </button>
        </div>
      </div>

      {/* Right side image */}
      <div className="hidden lg:block absolute right-0 top-0 h-full">
        <img
          src="public/images/freepik__background__84250 1.png"
          alt="right"
          className="h-full w-auto object-contain"
        />
      </div>

      {/* Footer Full-width at bottom */}
      <footer className="absolute bottom-0 left-0 w-screen">
        <img
          src="public/images/Vector 1.png"
          alt="Footer"
          className="w-screen h-auto object-cover"
        />
      </footer>
    </div>
  );
};

export default Mid;
