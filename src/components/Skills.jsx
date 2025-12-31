import React from 'react'

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend Development',
      skills: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Material-UI']
    },
    {
      category: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'REST APIs',  'Java']
    },
    {
      category: 'Database Management',
      skills: ['MySQL', 'MongoDB', 'Oracle', 'SQLite']
    },
    {
      category: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'Docker', 'Figma', 'VS Code', 'Postman']
    },
    {
      category: 'Software Concepts',
      skills: ['Microservices', 'Agile Methodologies', 'System Architecture', 'API Design']
    },
    {
      category: 'Languages',
      skills: ['French ', 'English ', 'Arabic ']
    }
  ];

  return (
    <section id="skills" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Skills & Expertise</h2>
        <div className="border-t border-gray-700 w-24 mx-auto mb-16"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="bg-gray-900 border border-gray-700 rounded-lg p-6 hover:border-cyan-400 transition-all duration-300 h-full flex flex-col"
              >
                {/* En-tête de la carte */}
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-white">{category.category}</h3>
                </div>

                {/* Séparateur */}
                <div className="border-t border-gray-700 mb-4"></div>

                {/* Compétences */}
                <div className="flex flex-wrap gap-2 flex-grow">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="bg-gray-800 text-gray-300 px-3 py-2 rounded-lg text-sm border border-gray-700 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills