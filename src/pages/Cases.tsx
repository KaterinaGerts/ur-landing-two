import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import { ArrowRight, ArrowLeft, Clock, TrendingUp, Target, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';

type CaseItem = {
  key: string;
  image: string;
  niche: string;
  task: string;
  solution: string;
  time: string;
  growth: string;
  tags: string[];
};

export default function CasesPage() {
  const { t, i18n } = useTranslation();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const localizedCases = (t('casesPage.items', { returnObjects: true }) as CaseItem[]) || [];

  return (
    <>
      <SEO
        title={t('casesPage.seoTitle')}
        description={t('casesPage.seoDescription')}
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
              {t('cases.title')}
            </h1>
            <p className="text-lg text-[#797d86]">
              {t('cases.subtitle')}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-10 lg:py-14 bg-[#0c0606]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {localizedCases.map((caseItem, index) => (
              <motion.div
                key={caseItem.key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group bg-[#00000073] rounded-2xl border border-[#ffffff2e] overflow-hidden hover:border-[#ffffff2e] hover:shadow-premium-lg transition-all duration-500"
              >
                <div className="relative h-56 lg:h-64 overflow-hidden">
                  <img
                    src={caseItem.image}
                    alt={caseItem.niche}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0606] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1.5 rounded-lg bg-[#00000073]/60 backdrop-blur-sm border border-[#ffffff2e] text-sm font-medium text-white">
                      {caseItem.niche}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 flex gap-2">
                    {caseItem.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 rounded-lg bg-[#00000073]/50 backdrop-blur-sm text-xs text-[#797d86] border border-[#ffffff2e]">
                        {tag}
                      </span>
                    ))}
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
                        <p className="text-sm text-[#797d86]">{caseItem.task}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-white mt-1 shrink-0" />
                      <div>
                        <span className="text-xs font-medium text-[#797d86] uppercase tracking-wider">
                          {t('common.solution')}
                        </span>
                        <p className="text-sm text-[#797d86]">{caseItem.solution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mb-6 pt-4 border-t border-[#ffffff2e]">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#797d86]" />
                      <span className="text-sm font-medium text-[#797d86]">{caseItem.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-white" />
                      <span className="text-sm font-medium text-[#6b8cae]">{caseItem.growth}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsFormOpen(true)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#00000073] text-white rounded-xl font-medium border border-[#ffffff2e] hover:bg-[#00000073] hover:border-[#ffffff2e] transition-all duration-300 group/btn"
                  >
                    {t('casesPage.cta')}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LeadForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} source="cases" />
    </>
  );
}
