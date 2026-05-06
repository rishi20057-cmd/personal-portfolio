import PageContainer from '../components/PageContainer';
import { GraduationCap, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <PageContainer id="about-page">
      {/* Left side: Intro text */}
      <div className="md:w-1/2 flex flex-col gap-8">
        <div>
          <h2 className="text-4xl font-bold mb-2 inline-block relative">
            About Me
            <div className="absolute -bottom-2 left-0 w-12 h-1.5 bg-blue-600"></div>
          </h2>
        </div>

        <div className="flex gap-6 items-start">
          <div className="bg-blue-100 p-4 rounded-full text-blue-600 shrink-0">
            <User size={32} />
          </div>
          <div className="space-y-4">
            <p className="text-gray-700 leading-relaxed text-lg">
              I am Rishi, a student with a strong interest in technology, electronics, and problem solving.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              I enjoy learning new technologies and building projects that make a difference.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Currently, I am focused on improving my programming skills and exploring the field of electronics and IoT.
            </p>
          </div>
        </div>
      </div>

      {/* Right side: Education Card */}
      <div className="md:w-1/2 flex justify-center items-center">
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white rounded-2xl p-8 shadow-2xl border border-gray-100 w-full max-w-md relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -z-0"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold text-blue-600">Education</h3>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold text-gray-900 leading-tight">
                  B.Tech in Electronics & Telecommunication Engineering
                </h4>
                <p className="text-gray-600 font-medium mt-1">Siddaganga Institute of Technology</p>
                <p className="text-blue-500 font-semibold mt-1">2025 – 2029</p>
              </div>

              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Key Coursework</p>
                <div className="flex flex-wrap gap-2">
                  {['Signals & Systems', 'Embedded Systems (C/C++)', 'Digital Electronics', 'Network Analysis'].map((course) => (
                    <span key={course} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full border border-gray-200">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </PageContainer>
  );
}
