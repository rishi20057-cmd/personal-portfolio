import PageContainer from '../components/PageContainer';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <PageContainer id="contact-page">
      <div className="md:w-1/2 flex flex-col gap-8">
        <div>
          <h2 className="text-4xl font-bold mb-2 inline-block relative">
            Contact Me
            <div className="absolute -bottom-2 left-0 w-12 h-1.5 bg-blue-600"></div>
          </h2>
        </div>

        <p className="text-gray-600 text-lg leading-relaxed">
          I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
        </p>

        <div className="flex flex-col gap-6 mt-4">
          <a href="mailto:1SI25ET038@sit.ac.in" className="flex items-center gap-4 text-gray-700 hover:text-blue-600 transition-colors group">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">Email</p>
              <p className="font-semibold">1SI25ET038@sit.ac.in</p>
            </div>
          </a>
          
          <a href="https://www.linkedin.com/in/rishiparyani07" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-700 hover:text-blue-600 transition-colors group">
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-600 group-hover:bg-[#0077b5] group-hover:text-white transition-all">
              <Linkedin size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">LinkedIn</p>
              <p className="font-semibold">linkedin.com/in/rishiparyani07</p>
            </div>
          </a>

          <a href="https://github.com/rishi20057-cmd" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-700 hover:text-blue-600 transition-colors group">
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-600 group-hover:bg-[#333] group-hover:text-white transition-all">
              <Github size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">GitHub</p>
              <p className="font-semibold">github.com/rishi20057-cmd</p>
            </div>
          </a>
        </div>
      </div>

      <div className="md:w-1/2">
        <form className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-500 uppercase">Your Name</label>
            <input type="text" className="bg-white border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" placeholder="John Doe" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-500 uppercase">Your Email</label>
            <input type="email" className="bg-white border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" placeholder="john@example.com" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-500 uppercase">Message</label>
            <textarea rows={4} className="bg-white border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none" placeholder="How can I help you?"></textarea>
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 active:scale-95">
            Send Message <Send size={18} />
          </button>
        </form>
      </div>
    </PageContainer>
  );
}
