import PageContainer from '../components/PageContainer';
import { Cloud, Smartphone, Eye, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

const projects = [
  {
    title: 'Smart Waste Collection (1st Semester)',
    description: 'Developed an optimized waste collection system using ultrasonic distance sensors to monitor bin levels in real-time. Created a route optimization algorithm for collection trucks to maximize efficiency. Integrated an IoT platform for data visualization.',
    tags: ['IOT', 'EMBEDDED C', 'SENSORS'],
    image: '/project1-new.jpg'
  },
  {
    title: 'Radar Detection System (2nd Semester)',
    description: 'Engineered a radar detection system that utilizes multi-sensor data fusion to track objects. The system integrates data from various sensors for enhanced range and accuracy in detection, processed using signal processing algorithms.',
    tags: ['SIGNAL PROCESSING', 'SENSOR FUSION', 'C++'],
    image: '/project2.png'
  }
];

export default function Projects() {
  return (
    <PageContainer id="projects-page">
      <div className="w-full flex flex-col gap-12">
        <div className="text-left">
          <h2 className="text-4xl font-bold mb-2 inline-block relative">
            My Projects
            <div className="absolute -bottom-2 left-0 w-12 h-1.5 bg-blue-600"></div>
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col md:flex-row gap-0 overflow-hidden group hover:shadow-2xl transition-all"
            >
              <div className="md:w-1/3 h-64 md:h-auto overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="md:w-2/3 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                        <ExternalLink size={20} />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-4 py-1.5 bg-gray-100 text-gray-600 font-bold text-xs uppercase tracking-wider rounded-lg border border-gray-100"
                    >
                      [{tag}]
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
