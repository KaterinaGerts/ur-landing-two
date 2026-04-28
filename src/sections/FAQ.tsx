import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  { key: 'q1' },
  { key: 'q2' },
  { key: 'q3' },
  { key: 'q4' },
  { key: 'q5' },
];

export default function FAQ() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
            {t('faq.title')}
          </h2>
          <p className="text-lg text-[#797d86] max-w-2xl mx-auto">
            {t('faq.subtitle')}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.key}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div
                className={`rounded-2xl border transition-all duration-300 ${
                  openIndex === index
                    ? 'border-[#ffffff2e] bg-[#00000073]'
                    : 'border-[#ffffff2e] bg-[#00000073] hover:border-[#ffffff2e]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center gap-4 p-5 lg:p-6 text-left"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    openIndex === index ? 'bg-[#00000073] text-white' : 'bg-[#00000073] text-[#797d86]'
                  }`}>
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-white flex-1">{t(`faq.${faq.key}.question`)}</span>
                  <ChevronDown className={`w-5 h-5 text-[#797d86] transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} />
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 lg:px-6 pb-5 lg:pb-6 pl-[4.5rem] lg:pl-[5.5rem]">
                        <p className="text-[#797d86] leading-relaxed">
                          {t(`faq.${faq.key}.answer`)}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
