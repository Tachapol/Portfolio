'use client';

import { motion } from 'framer-motion';
import { 
  SiPython, 
  SiPostgresql, 
  SiApachespark, 
  SiApacheairflow,
  SiTableau,
  SiDocker,
  SiMongodb,
  SiRedis,
  SiAmazonwebservices,
  SiGooglecloud,
} from 'react-icons/si';
import { FaDatabase, FaCloud } from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming & Scripting',
      skills: [
        { name: 'Python', icon: <SiPython />, level: 90 },
        { name: 'SQL', icon: <SiPostgresql />, level: 95 },
      ],
    },
    {
      title: 'Data Engineering Tools',
      skills: [
        { name: 'Apache Spark', icon: <SiApachespark />, level: 85 },
        { name: 'Airflow', icon: <SiApacheairflow />, level: 80 },
        { name: 'Docker', icon: <SiDocker />, level: 85 },
      ],
    },
    {
      title: 'Databases',
      skills: [
        { name: 'PostgreSQL', icon: <SiPostgresql />, level: 90 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 80 },
        { name: 'Redis', icon: <SiRedis />, level: 75 },
      ],
    },
    {
      title: 'Analytics & Visualization',
      skills: [
        { name: 'Tableau', icon: <SiTableau />, level: 85 },
        { name: 'Data Analysis', icon: <FaDatabase />, level: 90 },
      ],
    },
    {
      title: 'Cloud Platforms',
      skills: [
        { name: 'AWS', icon: <SiAmazonwebservices />, level: 85 },
        { name: 'Google Cloud', icon: <SiGooglecloud />, level: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-black/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-purple-500 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-semibold mb-6 text-purple-400">
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl text-blue-400">{skill.icon}</span>
                          <span className="text-gray-300">{skill.name}</span>
                        </div>
                        <span className="text-sm text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
