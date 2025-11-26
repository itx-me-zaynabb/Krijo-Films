import React from "react";

const events = [
  {
    image: "/images/Rectangle 62.png",
    title: "Red Carpet Premiere: Whispers Beneath the Rain",
    date: "November 25, 2025",
    venue: "Dolby Theatre, Los Angeles",
  },
  {
    image: "/images/Rectangle 65.png",
    title: "Comedy Night Special: Late Night Delivery Fan Screening",
    date: "November 25, 2025",
    venue: "Dolby Theatre, Los Angeles",
  },
  {
    image: "/images/Rectangle 69.png",
    title: "Horror Night Marathon: The Last Room + Don’t Turn Around",
    date: "November 25, 2025",
    venue: "Dolby Theatre, Los Angeles",
  },
  {
    image: "/images/Rectangle 70.png",
    title: "Behind the Lens: Filmmaking Workshop Series",
    date: "November 25, 2025",
    venue: "Dolby Theatre, Los Angeles",
  },
];

const UpcomingEvents = () => {
  return (
    <div className="w-full bg-neutral-950 py-12 flex flex-col items-center">
      <h1 className="flex items-center gap-3 text-white text-3xl font-bold tracking-wide">
        <img
          src="/images/sand-clock 1.png"
          alt="film icon"
          className="w-8 h-8 object-contain"
        />
        UPCOMING EVENTS
      </h1>

      <div className="w-20 h-1 bg-red-600 mt-3 mb-8 rounded-full"></div>

      {/* Event Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 w-full max-w-6xl px-4">
        {events.map((event, index) => (
          <div
            key={index}
            className="relative group flex flex-col sm:flex-row bg-neutral-900 rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105"
          >
            {/* Neon Border */}
            <div className="absolute inset-0 rounded-2xl border-2 border-red-600 opacity-0 group-hover:opacity-100 shadow-[0_0_20px_red] transition-opacity duration-300 pointer-events-none"></div>

            {/* Event Image */}
            <img
              src={event.image}
              alt={event.title}
              className="w-full sm:w-1/2 h-48 sm:h-auto object-cover"
            />

            {/* Event Details */}
            <div className="p-6 flex flex-col justify-between w-full sm:w-1/2 relative z-10">
              <div>
                <h2 className="text-white font-bold text-lg mb-2">
                  {event.title}
                </h2>
                <p className="text-white text-sm mb-1">
                  <span className="font-semibold">Date:</span> {event.date}
                </p>
                <p className="text-white text-sm mb-3">
                  <span className="font-semibold">Venue:</span> {event.venue}
                </p>
              </div>
              <button className="px-4 py-2 text-red-500 border border-red-500 rounded-full hover:bg-red-600 hover:text-white transition duration-300">
                Register
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <button className="mt-10 px-6 py-3 rounded-full text-white bg-red-600 hover:bg-red-700 font-semibold shadow-[0_0_20px_red] transition duration-300">
        View All
      </button>
    </div>
  );
};

export default UpcomingEvents;
