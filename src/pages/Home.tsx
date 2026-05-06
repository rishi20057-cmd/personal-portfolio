import PageContainer from '../components/PageContainer';
import { User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <PageContainer id="home-page">
      {/* Left: Profile Picture */}
      <div className="md:w-1/2 flex justify-center items-center relative">
        <div className="absolute w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
        <div className="w-64 h-64 md:w-72 md:h-72 rounded-[2rem] flex items-center justify-center relative overflow-hidden group shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-[6px] border-blue-50 bg-white">
          <img 
            src="/profile.jpg" 
            alt="Rishi Profile" 
            className="absolute w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.25]"
            style={{ 
              transform: 'scale(1.2)', 
              objectPosition: 'center 15%',
              filter: 'brightness(1.05) contrast(1.08) saturate(1.05)' 
            }}
          />
        </div>
      </div>

      {/* Right: Intro Text */}
      <div className="md:w-1/2 flex flex-col justify-center gap-6">
        <div>
          <h3 className="text-lg font-medium text-gray-500 mb-2">Hello, I'm</h3>
          <h1 className="text-6xl md:text-7xl font-bold mb-4">
            <span className="text-blue-600">Rishi</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4 leading-tight">
            Electronics & Telecommunication Engineering Student @ Siddaganga Institute of Technology
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
            I'm a passionate student dedicated to exploring the intersection of software and hardware. 
            I love building smart systems and figuring out how things work from the inside out.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mt-4">
          <Link to="/projects">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20 active:scale-95">
              View My Work <ArrowRight size={18} />
            </button>
          </Link>
          <Link to="/contact">
            <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-all active:scale-95">
              Contact Me
            </button>
          </Link>
        </div>
      </div>
    </PageContainer>
  );
}
