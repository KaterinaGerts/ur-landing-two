import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import { ArrowLeft, ArrowRight, Check, Zap, Layout, Building2, ShoppingCart, Layers, Sparkles, Rocket, Search } from 'lucide-react';
import { Link, useParams } from 'react-router';

type ServiceData = {
  title: string;
  description: string;
  iconKey: 'layout' | 'building2' | 'shoppingcart' | 'layers' | 'sparkles' | 'rocket' | 'search';
  image: string;
  features: string[];
  price: string;
  time: string;
};

export default function Service() {
  const { t } = useTranslation();
  const { serviceId } = useParams();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const servicesData = (t('servicePage.services', { returnObjects: true }) as Record<string, ServiceData>) || {};

  const iconByKey = {
    layout: Layout,
    building2: Building2,
    shoppingcart: ShoppingCart,
    layers: Layers,
    sparkles: Sparkles,
    rocket: Rocket,
    search: Search,
  };

  const service = servicesData[serviceId || ''];
  
  if (!service) {
    return (
      <div className="pt-24 pb-14 text-center bg-[#00000073] min-h-[80vh]">
        <h1 className="font-display font-bold text-4xl text-white mb-4">{t('servicePage.notFound')}</h1>
        <Link to="/" className="text-white hover:underline">{t('common.backHome')}</Link>
      </div>
    );
  }

  const Icon = iconByKey[service.iconKey] ?? Layout;

  return (
    <>
      <SEO title={`${service.title} — UR Dev`} description={service.description} />

      <div className="pt-20 pb-10 bg-[#00000073]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <Link to="/" className="inline-flex items-center gap-2 text-[#797d86] hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            {t('common.backHome')}
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#00000073] flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-[#797d86] uppercase tracking-wider">{t('servicePage.serviceLabel')}</span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4">
              {service.title}
            </h1>
            <p className="text-lg text-[#797d86] max-w-2xl">
              {service.description}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-10 lg:py-14 bg-[#0c0606]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-2xl overflow-hidden border border-[#ffffff2e]">
                <img src={service.image} alt={service.title} className="w-full h-auto" loading="lazy" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="font-display font-bold text-2xl text-white mb-6">{t('servicePage.whatIncluded')}</h2>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-white mt-0.5 shrink-0" />
                    <span className="text-[#797d86]">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4 p-6 rounded-2xl bg-[#00000073] border border-[#ffffff2e] mb-8">
                <div className="flex-1">
                  <span className="text-sm text-[#797d86]">{t('servicePage.price')}</span>
                  <div className="font-display font-bold text-2xl text-[#6b8cae]">{service.price}</div>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-[#797d86]">{t('servicePage.timeline')}</span>
                  <div className="font-display font-bold text-2xl text-white">{service.time}</div>
                </div>
              </div>

              <button
                onClick={() => setIsFormOpen(true)}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#6b8cae] text-white rounded-xl font-bold hover:bg-[#55789e] transition-all"
              >
                <Zap className="w-5 h-5" />
                {t('servicePage.order')}
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <LeadForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} source={`service_${serviceId}`} />
    </>
  );
}
