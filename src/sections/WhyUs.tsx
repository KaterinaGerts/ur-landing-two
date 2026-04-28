import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Layers, Sparkles, Search, Monitor, Gauge } from 'lucide-react';

const reasons = [
  { key: 'speed', icon: Zap },
  { key: 'complexity', icon: Layers },
  { key: 'wow', icon: Sparkles },
  { key: 'seo', icon: Search },
  { key: 'adaptive', icon: Monitor },
  { key: 'performance', icon: Gauge },
];

export default function WhyUs() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-6 lg:py-8 bg-[#0c0606]">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 lg:mb-10"
        >
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4 text-white">
            {t('whyUs.title')}
          </h2>
          <p className="text-lg text-[#797d86] max-w-2xl mx-auto">
            {t('whyUs.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 lg:p-8 rounded-2xl bg-[#00000073] border border-[#ffffff2e] hover:border-[#ffffff2e] hover:shadow-premium transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-[#00000073] flex items-center justify-center mb-5 group-hover:bg-[#00000073] transition-colors duration-300">
                <reason.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                {t(`whyUs.${reason.key}.title`)}
              </h3>
              <p className="text-[#797d86]">
                {t(`whyUs.${reason.key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
