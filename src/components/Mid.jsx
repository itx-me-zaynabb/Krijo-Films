import React from "react";

const Mid = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen text-white overflow-hidden"
    >
      {/* Page background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/background.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:flex lg:items-center lg:gap-12">
        {/* Left content */}
        <div className="lg:w-1/2">
          <p className="text-white text-sm mb-2">Popular</p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-1">
            Luli & Goni Lames -
          </h2>
          <h3 className="text-xl sm:text-2xl font-semibold mb-4">
            Destination: Albania!
          </h3>

          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-4">
            <span className="text-red-600 text-lg font-semibold">
              Rating • ★★★★☆
            </span>
            <p className="text-gray-300 text-sm mt-2 sm:mt-0">
              2025 • Comedy / Family / Travel
            </p>
          </div>

          <p className="text-gray-200 text-base leading-relaxed mb-6">
            Join Luli and Goni on their hilarious adventure through Albania!
            This heartwarming family comedy follows the Lemes family as they
            explore beautiful landscapes and rich culture, encountering
            unexpected surprises and creating unforgettable memories along the
            way.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-500 shadow-lg transition">
              WATCH NOW
            </button>
            <button className="px-6 py-2 border border-white text-white rounded-md hover:bg-white hover:text-black transition">
              WATCH TRAILER
            </button>
          </div>
        </div>

        {/* Right-side poster */}
        <div className="hidden lg:block lg:w-1/2 flex justify-center lg:justify-end">
          <img
            src="/images/freepik__background__84250 1.png"
            alt="Poster"
            className="w-full max-w-lg object-contain"
          />
        </div>
      </div>

      {/* Footer image */}
      <div className="absolute bottom-0 left-0 w-full -z-10">
        <img
          src="/images/Vector 1.png"
          alt="Footer"
          className="w-full h-auto object-contain"
        />
      </div>
    </section>
  );
};

export default Mid;
