import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ClipboardList, BarChart3, Box, Palette, Code, FileText, TestTube, Rocket } from 'lucide-react';

const steps = [
  { key: '1', icon: ClipboardList },
  { key: '2', icon: BarChart3 },
  { key: '3', icon: Box },
  { key: '4', icon: Palette },
  { key: '5', icon: Code },
  { key: '6', icon: FileText },
  { key: '7', icon: TestTube },
  { key: '8', icon: Rocket },
];

export default function Process() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-6 lg:py-8 bg-[#0c0606] relative overflow-hidden">
      {/* Top divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6b8cae]/[0.02] rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 lg:mb-10"
        >
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4 text-white">
            {t('process.title')}
          </h2>
          <p className="text-lg text-[#797d86] max-w-2xl mx-auto">
            {t('process.subtitle')}
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {/* Connector lines for desktop */}
            <div className="hidden lg:block absolute top-[4.5rem] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
            <div className="hidden lg:block absolute top-[4.5rem] left-[37.5%] right-[37.5%] h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
            <div className="hidden lg:block absolute top-[4.5rem] left-[62.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
            
            {steps.map((step, index) => (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="p-6 rounded-2xl bg-[#00000073] border border-[#ffffff2e] hover:border-[#ffffff2e] hover:shadow-premium transition-all duration-500 h-full">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#6b8cae] text-white flex items-center justify-center text-sm font-bold z-10 ring-4 ring-[#0c0606]">
                    {step.key}
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-[#00000073] flex items-center justify-center mb-4 mt-2">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">
                    {t(`process.steps.${step.key}`)}
                  </h3>
                  <p className="text-sm text-[#797d86]">
                    {t(`process.descriptions.${step.key}`)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
