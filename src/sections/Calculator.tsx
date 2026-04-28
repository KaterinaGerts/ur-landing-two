import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calculator as CalcIcon, ArrowRight, Check } from 'lucide-react';

const siteTypes = [
  { key: 'landing', basePrice: 50000 },
  { key: 'corporate', basePrice: 100000 },
  { key: 'ecommerce', basePrice: 150000 },
  { key: 'portal', basePrice: 200000 },
  { key: 'wow', basePrice: 250000 },
];

const timelines = [
  { key: 'urgent', multiplier: 1.5 },
  { key: 'fast', multiplier: 1.2 },
  { key: 'standard', multiplier: 1 },
  { key: 'flexible', multiplier: 0.9 },
];

const designs = [
  { key: 'template', price: 0 },
  { key: 'custom', price: 50000 },
  { key: 'wow', price: 100000 },
];

export default function Calculator({ onOpenForm }: { onOpenForm: () => void }) {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [siteType, setSiteType] = useState('landing');
  const [timeline, setTimeline] = useState('standard');
  const [design, setDesign] = useState('custom');
  const [seo, setSeo] = useState(true);
  const [content, setContent] = useState(true);
  const [showResult, setShowResult] = useState(false);

  const calculatePrice = () => {
    const type = siteTypes.find(t => t.key === siteType);
    const time = timelines.find(t => t.key === timeline);
    const des = designs.find(d => d.key === design);
    if (!type || !time || !des) return 0;
    let price = type.basePrice * time.multiplier + des.price;
    if (seo) price += 30000;
    if (content) price += 20000;
    return Math.round(price);
  };

  return (
    <section id="calculator" ref={ref} className="py-6 lg:py-8 bg-[#0c0606]">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 lg:mb-10"
        >
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4 text-white">
            {t('calculator.title')}
          </h2>
          <p className="text-lg text-[#797d86] max-w-2xl mx-auto">
            {t('calculator.subtitle')}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#00000073] rounded-2xl border border-[#ffffff2e] p-4 sm:p-6 lg:p-8"
          >
            <div className="mb-8">
              <label className="block font-medium text-white mb-3">{t('calculator.type.label')}</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {siteTypes.map((type) => (
                  <button
                    key={type.key}
                    onClick={() => { setSiteType(type.key); setShowResult(false); }}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-medium leading-tight text-left sm:text-center transition-all border ${
                      siteType === type.key
                        ? 'bg-[#6b8cae] text-white border-[#6b8cae]'
                        : 'bg-[#00000073] text-[#797d86] border-[#ffffff2e] hover:border-[#ffffff2e]'
                    }`}
                  >
                    {t(`calculator.type.${type.key}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <label className="block font-medium text-white mb-3">{t('calculator.timeline.label')}</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {timelines.map((time) => (
                  <button
                    key={time.key}
                    onClick={() => { setTimeline(time.key); setShowResult(false); }}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-medium leading-tight text-left sm:text-center transition-all border ${
                      timeline === time.key
                        ? 'bg-[#6b8cae] text-white border-[#6b8cae]'
                        : 'bg-[#00000073] text-[#797d86] border-[#ffffff2e] hover:border-[#ffffff2e]'
                    }`}
                  >
                    {t(`calculator.timeline.${time.key}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <label className="block font-medium text-white mb-3">{t('calculator.design.label')}</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {designs.map((des) => (
                  <button
                    key={des.key}
                    onClick={() => { setDesign(des.key); setShowResult(false); }}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-medium leading-tight text-left sm:text-center transition-all border ${
                      design === des.key
                        ? 'bg-[#6b8cae] text-white border-[#6b8cae]'
                        : 'bg-[#00000073] text-[#797d86] border-[#ffffff2e] hover:border-[#ffffff2e]'
                    }`}
                  >
                    {t(`calculator.design.${des.key}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <button
                onClick={() => { setSeo(!seo); setShowResult(false); }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                  seo
                    ? 'border-[#ffffff2e] bg-[#00000073]'
                    : 'border-[#ffffff2e] bg-[#00000073]'
                }`}
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                  seo ? 'bg-[#6b8cae]' : 'bg-[#00000073]'
                }`}>
                  {seo && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm font-medium text-[#797d86]">{t('calculator.seo.yes')}</span>
              </button>

              <button
                onClick={() => { setContent(!content); setShowResult(false); }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                  content
                    ? 'border-[#ffffff2e] bg-[#00000073]'
                    : 'border-[#ffffff2e] bg-[#00000073]'
                }`}
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                  content ? 'bg-[#6b8cae]' : 'bg-[#00000073]'
                }`}>
                  {content && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm font-medium text-[#797d86]">{t('calculator.content.yes')}</span>
              </button>
            </div>

            {!showResult && (
              <button
                onClick={() => setShowResult(true)}
                className="w-full flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-base bg-[#6b8cae] text-white rounded-xl font-bold hover:bg-[#55789e] transition-all"
              >
                <CalcIcon className="w-5 h-5" />
                {t('calculator.cta')}
              </button>
            )}

            {showResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center p-4 sm:p-6 rounded-xl bg-[#00000073] border border-[#ffffff2e]"
              >
                <p className="text-sm text-[#797d86] mb-2">{t('calculator.result.title')}</p>
                <div className="font-display font-bold text-2xl sm:text-3xl lg:text-5xl leading-tight break-words text-[#6b8cae] mb-2">
                  {t('calculator.result.from')} {calculatePrice().toLocaleString()} {t('calculator.result.currency')}
                </div>
                <p className="text-sm text-[#797d86] mb-6">{t('calculator.result.note')}</p>
                <button
                  onClick={onOpenForm}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#6b8cae] text-white rounded-xl font-bold hover:bg-[#55789e] transition-all"
                >
                  {t('calculator.result.submit')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
