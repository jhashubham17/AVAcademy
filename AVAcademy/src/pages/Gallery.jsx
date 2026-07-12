// src/pages/Gallery.jsx
import React from "react";

const Gallery = () => {
  return (
    <div>
      <h1 className="text-4xl md:text-6xl font-bold text-center">
        Our <span className="gradient-text">Gallery</span>
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
        {[
          "Smart Classroom",
          "Library",
          "Computer Lab",
          "Sports",
          "Science Lab",
          "Music Room",
          "Art Studio",
          "Campus",
        ].map((item, i) => (
          <div
            key={i}
            className="glass-card h-48 flex items-center justify-center hover:scale-105 transition duration-300"
          >
            <span className="text-center font-semibold">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
