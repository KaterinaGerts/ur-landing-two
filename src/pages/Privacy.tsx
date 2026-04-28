import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

export default function Privacy() {
  const { i18n, t } = useTranslation();
  const sections = (t('privacyPage.sections', { returnObjects: true }) as { title: string; text: string }[]) || [];

  return (
    <>
      <SEO
        title={t('privacyPage.seoTitle')}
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
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
              {t('privacyPage.title')}
            </h1>
          </motion.div>
        </div>
      </div>

      <section className="py-10 lg:py-14 bg-[#0c0606]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto space-y-6 text-[#797d86] leading-relaxed">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display font-bold text-xl text-white mb-3">{section.title}</h2>
                <p>{section.text}</p>
              </div>
            ))}

            <p className="text-sm text-[#797d86] pt-8 border-t border-[#ffffff2e]">
              {t('privacyPage.updated')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
