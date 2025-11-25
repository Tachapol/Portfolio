'use client';

import { motion } from 'framer-motion';
import { FaDatabase, FaChartLine, FaCode } from 'react-icons/fa';

const About = () => {
  const highlights = [
    {
      icon: <FaDatabase className="text-4xl text-blue-500" />,
      title: 'Data Engineering',
      description: 'Building scalable ETL pipelines and data warehouses',
    },
    {
      icon: <FaChartLine className="text-4xl text-purple-500" />,
      title: 'Data Analytics',
      description: 'Extracting insights from complex datasets',
    },
    {
      icon: <FaCode className="text-4xl text-pink-500" />,
      title: 'Automation',
      description: 'Developing efficient data workflows and processes',
    },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate data professional with expertise in both engineering and analytics. 
                I specialize in designing and implementing robust data pipelines, creating insightful 
                dashboards, and leveraging data to drive business decisions.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                With a strong foundation in SQL, Python, and modern data tools, I transform raw data 
                into actionable insights that help organizations make informed decisions and achieve 
                their goals.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">3+</div>
                  <div className="text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">20+</div>
                  <div className="text-gray-400">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">10+</div>
                  <div className="text-gray-400">Technologies</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-purple-500 transition-all duration-300"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
