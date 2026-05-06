import PageContainer from '../components/PageContainer';
import { Code, Cpu, Binary } from 'lucide-react';
import { motion } from 'motion/react';

const skills = [
  {
    icon: <Binary size={40} />,
    title: 'C Programming',
    description: 'Good knowledge of C programming and problem solving.',
    points: ['Memory Management', 'RTOS Basics', 'Firmware Development']
  },
  {
    icon: <Code size={40} />,
    title: 'C++',
    description: 'Understanding of OOP concepts and basic problem solving.',
    points: ['STL', 'OOP Concepts', 'Systems Programming']
  },
  {
    icon: <Cpu size={40} />,
    title: 'Electronics',
    description: 'Basic knowledge of electronic components and circuits.',
    points: ['Circuit Design (KiCad)', 'Telecomm Protocols', 'PCB Prototyping']
  }
];

export default function Skills() {
  return (
    <PageContainer id="skills-page">
      <div className="w-full flex flex-col gap-12">
        <div className="text-left">
          <h2 className="text-4xl font-bold mb-2 inline-block relative">
            My Skills
            <div className="absolute -bottom-2 left-0 w-12 h-1.5 bg-blue-600"></div>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-10 shadow-xl border border-gray-100 flex flex-col items-center text-center group transition-all duration-300 hover:shadow-2xl"
            >
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/30">
                {skill.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{skill.title}</h3>
              <p className="text-gray-500 mb-8 leading-relaxed">
                {skill.description}
              </p>

              <div className="w-full pt-6 border-t border-gray-100">
                <ul className="space-y-3">
                  {skill.points.map((point) => (
                    <li key={point} className="text-gray-600 font-medium flex items-center justify-center gap-2">
                       <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                       {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 w-12 h-1 bg-blue-600 rounded-full group-hover:w-20 transition-all"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
