import React from 'react'

const About = () => {

  const handleClick = (type) => {
    alert(`You clicked on ${type}!`) // tu peux remplacer par navigation
  }

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      
      {/* Effets d'arrière-plan */}
      <div className="absolute top-10 left-10 w-4 h-4 bg-cyan-400 rounded-full animate-pulse opacity-30"></div>
      <div className="absolute bottom-20 right-20 w-6 h-6 bg-blue-400 rounded-full animate-ping opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* En-tête centré */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-cyan-400 rounded-full"></div>
            <span className="text-cyan-400 font-semibold tracking-widest">ABOUT ME</span>
            <div className="w-8 h-0.5 bg-cyan-400 rounded-full"></div>
          </div>
          <h2 className="text-5xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Me</span>
          </h2>
          
          {/* Description principale centrée */}
          <div className="max-w-2xl mx-auto mb-16">
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
              <div className="relative bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-xl border border-cyan-400/20 rounded-2xl p-8 shadow-2xl">
                <p className="text-xl text-gray-300 leading-relaxed text-center">
                  Computer Science student passionate about building innovative web applications. 
                  Specialized in <span className="text-cyan-400 font-semibold">React</span>, <span className="text-cyan-400 font-semibold">Node.js</span>, and modern web technologies.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sections centrées en colonne */}
        <div className="max-w-3xl mx-auto space-y-6">
          
          <div
            onClick={() => handleClick('Education')}
            className="group relative cursor-pointer transition-all duration-300 hover:scale-102"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-xl border border-cyan-400/20 rounded-2xl p-8 hover:border-cyan-400/40 transition-colors duration-300 text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                <h3 className="text-2xl font-bold text-cyan-400">Education</h3>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                Engineering student at ESI Sidi Bel Abbès, majoring in Information Systems and Web Development
              </p>
            </div>
          </div>

          <div
            onClick={() => handleClick('Experience')}
            className="group relative cursor-pointer transition-all duration-300 hover:scale-102"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-xl border border-cyan-400/20 rounded-2xl p-8 hover:border-cyan-400/40 transition-colors duration-300 text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <h3 className="text-2xl font-bold text-cyan-400">Experience</h3>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                3 years of hands-on experience in full-stack web development
              </p>
            </div>
          </div>

          <div
            onClick={() => handleClick('Passion')}
            className="group relative cursor-pointer transition-all duration-300 hover:scale-102"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-xl border border-cyan-400/20 rounded-2xl p-8 hover:border-cyan-400/40 transition-colors duration-300 text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                <h3 className="text-2xl font-bold text-cyan-400">Passion</h3>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                Eager to take on new challenges and contribute to innovative projects
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About