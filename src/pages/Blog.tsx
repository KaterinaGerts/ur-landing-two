import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { ArrowLeft, Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router';

type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
};

export default function Blog() {
  const { t, i18n } = useTranslation();
  const posts = (t('blogPage.posts', { returnObjects: true }) as BlogPost[]) || [];

  return (
    <>
      <SEO
        title={t('blogPage.seoTitle')}
        description={t('blogPage.seoDescription')}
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
              {t('nav.blog')}
            </h1>
            <p className="text-lg text-[#797d86]">
              {t('blogPage.subtitle')}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-10 lg:py-14 bg-[#0c0606]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {posts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-[#00000073] rounded-2xl border border-[#ffffff2e] overflow-hidden hover:border-[#ffffff2e] hover:shadow-premium-lg transition-all duration-500"
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center gap-1 text-xs text-[#797d86]">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[#797d86]">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h2 className="font-display font-bold text-xl text-white mb-3 group-hover:text-white transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#797d86] mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {post.tags.map(tag => (
                        <span key={tag} className="flex items-center gap-1 px-2 py-1 rounded-md bg-[#00000073] border border-[#ffffff2e] text-xs text-[#797d86]">
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="flex items-center gap-1 text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      {t('blogPage.read')}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
