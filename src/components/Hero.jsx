import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      
      {/* Effet de particules en arrière-plan */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5"></div>
      
      {/* Contenu principal - TOUT CENTRÉ */}
      <div className="container mx-auto px-6 relative z-30">
        <div className="flex flex-col items-center justify-center text-center relative">
          
          {/* Logo "Available" petit à droite */}
          <div className="absolute top-20 right-20 md:top-6 md:right-">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full flex items-center justify-center border border-cyan-400/20 backdrop-blur-sm shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400/5 to-blue-400/5 rounded-full flex items-center justify-center border border-cyan-400/10">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 rounded-full flex items-center justify-center border border-cyan-400/30 shadow-inner">
                    <div className="text-center">
                      <div className="text-xs text-cyan-400 font-semibold">AVAIL</div>
                      <div className="text-[10px] text-gray-400">WORK</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Nom et titre */}
          <div className="mb-8 mt-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Narimane Taibi
            </h1>
            
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"></div>
              <p className="text-xl md:text-2xl text-cyan-400 font-semibold tracking-wide">
                Full Stack Developer
              </p>
              <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
            </div>
          </div>

          {/* Description centrée */}
          <div className="max-w-2xl mx-auto mb-10">
            <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/40 backdrop-blur-md border border-cyan-400/20 p-6 md:p-8 rounded-2xl shadow-2xl">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Computer Science student passionate about building innovative web applications. 
                Specialized in <span className="text-cyan-400 font-semibold">React</span>, <span className="text-cyan-400 font-semibold">Node.js</span>, and modern web technologies.
              </p>
            </div>
          </div>

          {/* Boutons centrés */}
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <a 
              href="#projects" 
              className="group relative overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/30"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 tracking-wide">View My Work</span>
            </a>
            <a 
              href="#contact" 
              className="group relative overflow-hidden border-2 border-cyan-400 text-cyan-400 font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:text-black"
            >
              <span className="tracking-wide">Contact Me</span>
            </a>
          </div>

          {/* Ligne de séparation design */}
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full"></div>
        </div>
      </div>

      {/* Indicateur de scroll */}
      {!isScrolled && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-cyan-400 z-30 space-y-2">
          <span className="text-sm tracking-wide animate-pulse">Scroll to Explore</span>
          <div className="w-0.5 h-12 bg-gradient-to-b from-cyan-400 to-transparent animate-bounce"></div>
        </div>
      )}
    </section>
  )
}

export default Hero