import React from "react";

const NewsLetter = () => {
  return (
    <div
      className="bg-cover bg-black bg-center bg-no-repeat w-full h-[400px] flex flex-col justify-center items-center text-center px-4"
      style={{ backgroundImage: "url('/images/Group 97.png')" }}
    >
      {/* Title */}
      <h1 className="text-4xl text-white font-bold mb-4">
        Subscribe to Newsletter!
      </h1>

      {/* Paragraph */}
      <p className="text-white text-lg mb-6 max-w-xl">
        Leave your email and subscribe to all our news. You will receive our
        confirmation letter with all details. Don’t miss any new releases!
      </p>

      {/* Input + Button */}
      <div className="flex gap-4">
        <input
          className="px-5 py-2 rounded-full text-sm font-semibold text-white"
          placeholder="Enter your Email"
          type="text"
        />
        <button className="px-5 py-2 rounded-full text-sm font-semibold text-white bg-black hover:bg-gray-700">
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default NewsLetter;
