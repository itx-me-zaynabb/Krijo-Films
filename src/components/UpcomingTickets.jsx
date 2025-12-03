import React from "react";

const UpcomingTickets = () => {
  const titles = [
    "Whispers Beneath the Rain – Red Carpet Premiere",
    "Late Night Delivery – Fan Comedy Screening",
    "The Last Room – Halloween Horror Marathon",
    "Behind the Lens – Filmmaking Workshop Series",
  ];

  return (
    <section
      id="new"
      className="w-full bg-black py-10 flex flex-col items-center"
    >
      <h2 className="flex items-center gap-3 text-white text-2xl sm:text-3xl font-bold tracking-wide">
        <img
          src="/images/sand-clock 1.png"
          alt="film icon"
          className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
        />
        UPCOMING TICKETS
      </h2>

      <div className="w-16 sm:w-20 h-1 bg-red-600 mt-3 mb-8 rounded-full" />

      <div className="w-full max-w-7xl px-4">
        <div className="md:hidden -mx-4 px-4 overflow-x-auto">
          <div className="flex gap-6 items-start snap-x snap-mandatory">
            {titles.map((title, idx) => (
              <article
                key={idx}
                className="snap-center flex-shrink-0 w-64 sm:w-72"
                aria-labelledby={`ticket-${idx}`}
              >
                <div className="group bg-black rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 p-4">
                  <div className="relative w-full flex justify-center items-center bg-black rounded-xl py-3">
                    <img
                      src="/images/Group.png"
                      alt={title}
                      className="w-32 h-32 sm:w-36 sm:h-36 object-contain"
                      loading="lazy"
                      width={144}
                      height={144}
                    />
                    <div className="absolute inset-0 rounded-xl border-2 border-red-600 opacity-0 group-hover:opacity-100 shadow-[0_0_20px_red] transition-opacity duration-300" />
                  </div>
                </div>

                <p
                  id={`ticket-${idx}`}
                  className="text-white font-medium text-xs sm:text-sm mt-3 w-56 mx-auto leading-snug"
                >
                  {title}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-8">
          {titles.map((title, idx) => (
            <article
              key={idx}
              className="text-center"
              aria-labelledby={`ticket-md-${idx}`}
            >
              <div className="group bg-neutral-900 rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 p-6">
                <div className="relative w-full flex justify-center items-center bg-neutral-900 rounded-xl py-6">
                  <img
                    src="/images/Group.png"
                    alt={title}
                    className="w-36 h-36 object-contain"
                    loading="lazy"
                    width={144}
                    height={144}
                  />
                  <div className="absolute inset-0 rounded-xl border-2 border-red-600 opacity-0 group-hover:opacity-100 shadow-[0_0_20px_red] transition-opacity duration-300" />
                </div>
              </div>

              <p
                id={`ticket-md-${idx}`}
                className="text-white font-medium text-sm mt-3 mx-auto leading-snug"
              >
                {title}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingTickets;
