import React, { useState } from 'react';

const ProjectCard = ({ 
  title, 
  year, 
  description, 
  tags, 
  type, 
  images = [],
  githubUrl,
  demoUrl 
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 hover:border-cyan-400 transition-all duration-300">
      
      {/* Images avec navigation - OBJECT-CONTAIN pour voir toute l'image */}
      {images.length > 0 && (
        <div className="relative mb-4 bg-gray-800 rounded">
          <div className="flex items-center justify-center h-64 p-2"> {/* Container avec padding */}
            <img 
              src={images[currentImageIndex]} 
              alt={title}
              className="max-w-full max-h-full object-contain" /* Changé ici */
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/400x300/1e293b/94a3b8?text=Project+Image";
              }}
            />
          </div>
          
          {images.length > 1 && (
            <>
              <button 
                onClick={prevImage}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-70 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-opacity-90 transition"
              >
                ‹
              </button>
              
              <button 
                onClick={nextImage}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-70 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-opacity-90 transition"
              >
                ›
              </button>

              {/* Points indicateurs */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full ${
                      index === currentImageIndex ? 'bg-cyan-400' : 'bg-white bg-opacity-50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Titre et année */}
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <span className="text-gray-400 text-sm">{year}</span>
      </div>

      {/* Type */}
      <p className="text-cyan-400 text-sm mb-3">{type}</p>

      {/* Description */}
      <p className="text-gray-300 mb-4">{description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <span 
            key={tag}
            className="bg-gray-800 text-gray-300 px-2 py-1 rounded text-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Boutons */}
      <div className="flex gap-4">
        {githubUrl && (
          <a 
            href={githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300"
          >
            GitHub
          </a>
        )}
        {demoUrl && (
          <a 
            href={demoUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;