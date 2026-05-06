import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  id?: string;
}

export default function PageContainer({ children, id }: PageContainerProps) {
  return (
    <div id={id} className="min-h-screen bg-[#f3f4f6] pt-24 pb-12 px-4 md:px-8 lg:px-12 flex justify-center items-start">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden min-h-[70vh] flex flex-col md:flex-row p-8 md:p-12 lg:p-16 gap-12"
      >
        {children}
      </motion.div>
    </div>
  );
}
