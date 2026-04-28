import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { ArrowLeft, Zap, Users, Award, Target } from 'lucide-react';
import { Link } from 'react-router';
import { getAboutPageContent, type AboutPageContent } from '../lib/strapi';

export default function About() {
  const { t, i18n } = useTranslation();
  const [cmsContent, setCmsContent] = useState<AboutPageContent | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadContent = async () => {
      try {
        const content = await getAboutPageContent(i18n.language === 'ru' ? 'ru' : 'en');
        if (isMounted) {
          setCmsContent(content);
        }
      } catch (error) {
        console.warn('[About] Failed to load content from Strapi.', error);
      }
    };

    void loadContent();
    return () => {
      isMounted = false;
    };
  }, [i18n.language]);

  const fallbackValues = (t('aboutPageFallback.values', { returnObjects: true }) as { iconKey: 'zap' | 'target' | 'users' | 'award'; title: string; description: string }[]) || [];
  const teamFallback = (t('aboutPageFallback.team', { returnObjects: true }) as { role: string; name: string }[]) || [];

  const iconByKey = {
    zap: Zap,
    target: Target,
    users: Users,
    award: Award,
  } as const;

  const valuesData = cmsContent?.values?.length
    ? cmsContent.values.map((item) => ({
        icon: iconByKey[item.iconKey] ?? Users,
        title: item.title,
        description: item.description,
      }))
    : fallbackValues.map((item) => ({
        icon: iconByKey[item.iconKey] ?? Users,
        title: item.title,
        description: item.description,
      }));

  const statsData = cmsContent?.stats?.length
    ? cmsContent.stats
    : ((t('aboutPageFallback.stats', { returnObjects: true }) as { value: string; label: string }[]) || []);

  const teamData = cmsContent?.team?.length ? cmsContent.team : teamFallback;
  const storyParagraphs =
    cmsContent?.storyParagraphs?.length
      ? cmsContent.storyParagraphs
      : ((t('aboutPageFallback.storyParagraphs', { returnObjects: true }) as string[]) || []);

  return (
    <>
      <SEO
        title={cmsContent?.seoTitle || t('aboutPageFallback.seoTitle')}
        description={
          cmsContent?.seoDescription || t('aboutPageFallback.seoDescription')
        }
        lang={i18n.language}
      />

      <div className="pt-20 pb-10 bg-[#00000073]">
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
              {cmsContent?.title || t('nav.about')}
            </h1>
            <p className="text-lg text-[#797d86]">
              {cmsContent?.subtitle || t('aboutPageFallback.subtitle')}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-10 lg:py-14 bg-[#0c0606]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mb-14"
          >
            <h2 className="font-display font-bold text-3xl text-white mb-6">
              {cmsContent?.storyTitle || t('aboutPageFallback.storyTitle')}
            </h2>
            <div className="space-y-4 text-[#797d86] leading-relaxed">
              {storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="font-display font-bold text-3xl text-white mb-8 text-center">
              {cmsContent?.valuesTitle || t('aboutPageFallback.valuesTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {valuesData.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-[#00000073] border border-[#ffffff2e] hover:border-[#ffffff2e] hover:shadow-premium transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#00000073] flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white mb-2 leading-tight break-words">{value.title}</h3>
                  <p className="text-sm text-[#797d86]">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14 max-w-4xl mx-auto"
          >
            {statsData.map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-2xl bg-[#00000073] border border-[#ffffff2e]">
                <div className="font-display font-bold text-3xl text-[#6b8cae] mb-1">{stat.value}</div>
                <div className="text-sm text-[#797d86]">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl text-white mb-8 text-center">
              {cmsContent?.teamTitle || t('aboutPageFallback.teamTitle')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {teamData.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-[#00000073] border border-[#ffffff2e]"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#00000073] flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-medium text-white mb-1">{member.name}</h3>
                  <p className="text-sm text-[#797d86]">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
