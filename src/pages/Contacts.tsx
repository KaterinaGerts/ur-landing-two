import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { ArrowLeft, Send, CheckCircle, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router';
import { getContactsPageContent, sendLeadToStrapi, type ContactsPageContent } from '../lib/strapi';

export default function Contacts() {
  const { t, i18n } = useTranslation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [cmsContent, setCmsContent] = useState<ContactsPageContent | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    telegram: '',
    task: '',
  });

  useEffect(() => {
    let isMounted = true;

    const loadCmsContent = async () => {
      try {
        const content = await getContactsPageContent(i18n.language === 'ru' ? 'ru' : 'en');
        if (isMounted) {
          setCmsContent(content);
        }
      } catch (error) {
        console.warn('[Contacts] Failed to load contacts page from Strapi.', error);
      }
    };

    void loadCmsContent();

    return () => {
      isMounted = false;
    };
  }, [i18n.language]);

  const contactItems = cmsContent?.contactItems?.length
    ? cmsContent.contactItems
    : ((t('contactsPage.fallbackContacts', { returnObjects: true }) as {
        type: 'phone' | 'email' | 'address' | 'schedule';
        title: string;
        line1: string;
        line2?: string;
        href?: string;
      }[]) || []);

  const getContactIcon = (type: string) => {
    if (type === 'phone') return <Phone className="w-5 h-5 text-white" />;
    if (type === 'email') return <Mail className="w-5 h-5 text-white" />;
    if (type === 'address') return <MapPin className="w-5 h-5 text-white" />;
    return <MessageCircle className="w-5 h-5 text-white" />;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await sendLeadToStrapi({ ...formData, source: 'contacts_page' });
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', telegram: '', task: '' });
      }, 3000);
    } catch (error) {
      console.error('Lead submit failed', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title={t('seo.contacts.title')}
        description={t('seo.contacts.description')}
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
              {cmsContent?.heroTitle || t('nav.contacts')}
            </h1>
            <p className="text-lg text-[#797d86]">
              {cmsContent?.heroSubtitle || t('contactsPage.heroSubtitleFallback')}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-10 lg:py-14 bg-[#0c0606]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 max-w-6xl mx-auto">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="p-6 lg:p-8 rounded-2xl bg-[#00000073] border border-[#ffffff2e]">
                <h2 className="font-display font-bold text-2xl text-white mb-2">{t('contactsPage.submitRequestTitle')}</h2>
                <p className="text-[#797d86] text-sm mb-6">
                  {t('contactsPage.submitRequestSubtitle')}
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-[#00000073] rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="font-display font-bold text-lg text-white mb-2">{cmsContent?.successTitle || t('form.success')}</h4>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {[
                      { label: t('form.name'), key: 'name', type: 'text', placeholder: t('contactsPage.placeholders.name') },
                      { label: t('form.phone'), key: 'phone', type: 'tel', placeholder: '+7 (999) 999-99-99' },
                      { label: t('form.telegram'), key: 'telegram', type: 'text', placeholder: t('contactsPage.placeholders.telegram') },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-sm font-medium text-[#797d86] mb-1.5">{field.label}</label>
                        <input
                          type={field.type}
                          required={field.key !== 'telegram'}
                          value={formData[field.key as keyof typeof formData]}
                          onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#ffffff2e] bg-[#00000073] text-white placeholder-[#797d86]/60 focus:ring-2 focus:ring-white/20 focus:border-[#ffffff2e] transition-all outline-none"
                          placeholder={field.placeholder}
                        />
                      </div>
                    ))}

                    <div>
                      <label className="block text-sm font-medium text-[#797d86] mb-1.5">{t('form.task')}</label>
                      <textarea
                        rows={3}
                        value={formData.task}
                        onChange={(e) => setFormData({ ...formData, task: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#ffffff2e] bg-[#00000073] text-white placeholder-[#797d86]/60 focus:ring-2 focus:ring-white/20 focus:border-[#ffffff2e] transition-all outline-none resize-none"
                        placeholder={t('contactsPage.placeholders.task')}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#6b8cae] text-white rounded-xl font-bold hover:bg-[#55789e] transition-all disabled:opacity-50"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          {cmsContent?.loadingButtonText || t('common.sending')}
                        </>
                      ) : (
                        <><Send className="w-4 h-4" />{cmsContent?.submitButtonText || t('form.submit')}</>
                      )}
                    </button>

                    <p className="text-xs text-center text-[#797d86]">
                      {t('leadForm.privacyNote')}
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Links */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h2 className="font-display font-bold text-xl text-white mb-6">{t('contactsPage.orContactDirectly')}</h2>
              
              <div className="space-y-4">
                <a 
                  href={cmsContent?.telegramUrl || 'https://t.me/urdev'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#00000073] border border-[#ffffff2e] hover:border-[#ffffff2e] hover:bg-[#00000073] transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#00000073] flex items-center justify-center">
                    <Send className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white">{cmsContent?.telegramTitle || 'Telegram'}</h3>
                    <p className="text-sm text-[#797d86]">{cmsContent?.telegramSubtitle || t('contactsPage.telegramFallbackSubtitle')}</p>
                  </div>
                </a>

                {contactItems.map((item) => {
                  const content = (
                    <>
                      <div className="w-12 h-12 rounded-xl bg-[#00000073] flex items-center justify-center">
                        {getContactIcon(item.type)}
                      </div>
                      <div>
                        <h3 className="font-medium text-white">{item.title}</h3>
                        <p className="text-sm text-[#797d86]">{item.line1}</p>
                        {item.line2 ? <p className="text-sm text-[#797d86]">{item.line2}</p> : null}
                      </div>
                    </>
                  );

                  if (item.href) {
                    return (
                      <a
                        key={`${item.type}-${item.title}`}
                        href={item.href}
                        className="flex items-center gap-4 p-4 rounded-xl bg-[#00000073] border border-[#ffffff2e]"
                      >
                        {content}
                      </a>
                    );
                  }

                  return (
                    <div
                      key={`${item.type}-${item.title}`}
                      className="flex items-center gap-4 p-4 rounded-xl bg-[#00000073] border border-[#ffffff2e]"
                    >
                      {content}
                    </div>
                  );
                })}

                <div className="p-4 rounded-xl bg-[#00000073] border border-[#ffffff2e]">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="w-5 h-5 text-white" />
                    <span className="font-medium text-white">{t('contactsPage.quickStartTitle')}</span>
                  </div>
                  <p className="text-sm text-[#797d86]">{t('contactsPage.quickStartSubtitle')}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
