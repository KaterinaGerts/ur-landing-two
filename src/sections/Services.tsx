import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Layout, Building2, ShoppingCart, Newspaper, Layers, Boxes, Sparkles } from 'lucide-react';

const services = [
  { key: 'landing', icon: Layout, image: '/images/service-landing.jpg' },
  { key: 'corporate', icon: Building2, image: '/images/service-corporate.jpg' },
  { key: 'ecommerce', icon: ShoppingCart, image: '/images/service-ecommerce.jpg' },
  { key: 'media', icon: Newspaper, image: '/images/service-media.jpg' },
  { key: 'portal', icon: Layers, image: '/images/service-portal.jpg' },
  { key: 'crm', icon: Boxes, image: '/images/service-crm.jpg' },
  { key: 'wow', icon: Sparkles, image: '/images/wow-design.jpg' },
];

export default function Services() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={ref} className="py-6 lg:py-8 bg-[#0c0606] relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 lg:mb-10"
        >
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4 text-white">
            {t('services.title')}
          </h2>
          <p className="text-lg text-[#797d86] max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to={`/services/${service.key === 'wow' ? 'wow' : service.key === 'crm' ? 'complex' : service.key}`}
                className="group block h-full bg-[#00000073] rounded-2xl border border-[#ffffff2e] overflow-hidden hover:border-[#ffffff2e] hover:shadow-premium-lg transition-all duration-500"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={t(`services.${service.key}.title`)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0606] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-[#00000073]/60 backdrop-blur-sm border border-[#ffffff2e] flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-bold text-lg text-white">
                      {t(`services.${service.key}.title`)}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#797d86] opacity-0 group-hover:opacity-100 group-hover:text-white transition-all" />
                  </div>
                  <p className="text-sm text-[#797d86]">
                    {t(`services.${service.key}.description`)}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
