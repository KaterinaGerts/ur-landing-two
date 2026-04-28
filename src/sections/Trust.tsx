import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Rocket, Search, Monitor, Shield, TrendingUp } from 'lucide-react';

const stats = [
  { icon: TrendingUp, value: '50+', label: 'projects', desc: 'projectsDesc' },
  { icon: Rocket, value: '1', label: 'speed', desc: 'speedDesc', suffix: ' день' },
  { icon: Search, value: '100%', label: 'seo', desc: 'seoDesc' },
  { icon: Monitor, value: '100%', label: 'adaptive', desc: 'adaptiveDesc' },
  { icon: Shield, value: '12', label: 'support', desc: 'supportDesc', suffix: ' мес' },
];

export default function Trust() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-6 lg:py-8 bg-[#0c0606] relative overflow-hidden">
      {/* Subtle gradient glow for depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#6b8cae]/[0.02] rounded-full blur-[150px] pointer-events-none" />
      
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 lg:mb-10"
        >
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 text-white">
            {t('trust.title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group text-center p-6 rounded-2xl bg-[#00000073] border border-[#ffffff2e] hover:border-[#ffffff2e] hover:shadow-premium transition-all duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#00000073] flex items-center justify-center group-hover:bg-[#00000073] transition-colors duration-300">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="font-display font-bold text-2xl lg:text-3xl text-[#6b8cae] mb-1">
                {stat.value}{stat.suffix || ''}
              </div>
              <div className="text-sm text-[#797d86]">
                {t(`trust.${stat.desc}`)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
