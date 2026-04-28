import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import { Check, ArrowLeft, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

type PricingPlan = {
  name: string;
  price: string;
  time: string;
  features: string[];
  popular: boolean;
};

export default function Pricing() {
  const { t, i18n } = useTranslation();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const localizedPlans = (t('pricingPage.plans', { returnObjects: true }) as PricingPlan[]) || [];

  return (
    <>
      <SEO
        title={t('pricingPage.seoTitle')}
        description={t('pricingPage.seoDescription')}
        lang={i18n.language}
      />

      <div className="pt-20 pb-10 bg-[#0c0606]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <Link to="/" className="inline-flex items-center gap-2 text-[#797d86] hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            {t('common.backHome')}
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4">
              {t('nav.pricing')}
            </h1>
            <p className="text-lg text-[#797d86]">
              {t('pricingPage.subtitle')}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-10 lg:py-14 bg-[#0c0606]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {localizedPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative p-6 lg:p-8 rounded-2xl border transition-all duration-500 ${
                  plan.popular
                    ? 'border-[#ffffff2e] bg-[#00000073] shadow-premium-lg scale-105'
                    : 'border-[#ffffff2e] bg-[#00000073] hover:border-[#ffffff2e] hover:shadow-premium'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#6b8cae] text-white rounded-full text-xs font-bold">
                    {t('pricingPage.popular')}
                  </div>
                )}

                <h3 className="font-display font-bold text-xl text-white mb-2">{plan.name}</h3>
                <div className="font-display font-bold text-3xl text-[#6b8cae] mb-1">{plan.price}</div>
                <div className="text-sm text-[#797d86] mb-6">{plan.time}</div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-white mt-0.5 shrink-0" />
                      <span className="text-sm text-[#797d86]">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setIsFormOpen(true)}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold transition-all ${
                    plan.popular
                      ? 'bg-[#6b8cae] text-white hover:bg-[#55789e]'
                      : 'bg-[#00000073] text-white border border-[#ffffff2e] hover:bg-[#00000073] hover:border-[#ffffff2e] transition-all duration-300'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  {t('pricingPage.order')}
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="max-w-3xl mx-auto mt-10 lg:mt-12 p-6 lg:p-8 rounded-2xl bg-[#00000073] border border-[#ffffff2e]"
          >
            <h3 className="font-display font-bold text-xl text-white mb-4 text-center">
              {t('pricingPage.customTitle')}
            </h3>
            <p className="text-[#797d86] text-center mb-6">
              {t('pricingPage.customSubtitle')}
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => setIsFormOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-[#6b8cae] text-white rounded-xl font-bold hover:bg-[#55789e] transition-all"
              >
                {t('pricingPage.customCta')}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <LeadForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} source="pricing" />
    </>
  );
}
