import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Clock, TrendingUp, Target, CheckCircle } from 'lucide-react';

const cases = [
  { key: 'case1', image: '/images/case-cosmetics.jpg' },
  { key: 'case2', image: '/images/case-dental.jpg' },
  { key: 'case3', image: '/images/case-education.jpg' },
  { key: 'case4', image: '/images/case-media.jpg' },
];

export default function Cases() {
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
            {t('cases.title')}
          </h2>
          <p className="text-lg text-[#797d86] max-w-2xl mx-auto">
            {t('cases.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {cases.map((caseItem, index) => (
            <motion.div
              key={caseItem.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group bg-[#00000073] rounded-2xl border border-[#ffffff2e] overflow-hidden hover:border-[#ffffff2e] hover:shadow-premium-lg transition-all duration-500"
            >
              <div className="relative h-56 lg:h-64 overflow-hidden">
                <img
                  src={caseItem.image}
                  alt={t(`cases.${caseItem.key}.niche`)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0606] via-transparent to-transparent" />
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#00000073]/60 backdrop-blur-sm border border-[#ffffff2e] text-sm font-medium text-white">
                  {t(`cases.${caseItem.key}.niche`)}
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <Target className="w-4 h-4 text-[#797d86] mt-1 shrink-0" />
                    <div>
                      <span className="text-xs font-medium text-[#797d86] uppercase tracking-wider">
                        {t('common.task')}
                      </span>
                      <p className="text-sm text-[#797d86]">{t(`cases.${caseItem.key}.task`)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#6b8cae] mt-1 shrink-0" />
                    <div>
                      <span className="text-xs font-medium text-[#797d86] uppercase tracking-wider">
                        {t('common.solution')}
                      </span>
                      <p className="text-sm text-[#797d86]">{t(`cases.${caseItem.key}.solution`)}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6 mb-6 pt-4 border-t border-[#ffffff2e]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#797d86]" />
                    <span className="text-sm font-medium text-[#797d86]">{t(`cases.${caseItem.key}.time`)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#6b8cae]" />
                    <span className="text-sm font-medium text-[#6b8cae]">{t(`cases.${caseItem.key}.growth`)}</span>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#00000073] text-white rounded-xl font-medium border border-[#ffffff2e] hover:bg-[#00000073] hover:border-[#ffffff2e] transition-all duration-300 group/btn">
                  {t(`cases.${caseItem.key}.cta`)}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            to="/cases"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#ffffff2e] rounded-xl font-medium text-[#797d86] hover:text-white hover:border-[#ffffff2e] hover:bg-[#00000073] transition-all"
          >
            {t('cases.allCases')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
