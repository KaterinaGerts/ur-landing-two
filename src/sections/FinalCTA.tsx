import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Send } from 'lucide-react';

interface FinalCTAProps {
  onOpenForm: () => void;
}

export default function FinalCTA({ onOpenForm }: FinalCTAProps) {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-6 lg:py-8 bg-[#0c0606] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6b8cae]/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-6">
            {t('finalCta.title')}
          </h2>
          <p className="text-lg text-[#797d86] mb-10 max-w-xl mx-auto">
            {t('finalCta.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenForm}
              className="group flex items-center gap-2 px-8 py-4 bg-[#6b8cae] text-white rounded-2xl font-bold hover:bg-[#55789e] transition-all"
            >
              {t('finalCta.cta')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="https://t.me/urdev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-[#00000073] text-white rounded-2xl font-semibold border border-[#ffffff2e] hover:bg-[#00000073] hover:border-[#ffffff2e] transition-all"
            >
              <Send className="w-5 h-5" />
              {t('finalCta.secondary')}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
