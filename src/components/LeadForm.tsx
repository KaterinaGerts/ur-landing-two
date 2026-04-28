import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Send, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendLeadToStrapi } from '../lib/strapi';

interface LeadFormProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
}

export default function LeadForm({ isOpen, onClose, source = 'general' }: LeadFormProps) {
  const { t } = useTranslation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    telegram: '',
    task: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitError(null);

    try {
      await sendLeadToStrapi({ ...formData, source });
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', telegram: '', task: '' });
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Lead submit failed', error);
      setSubmitError(t('leadForm.submitError'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#00000073]/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#00000073] border border-[#ffffff2e] rounded-2xl shadow-premium-lg max-w-md w-full overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#ffffff2e]">
              <h3 className="font-display font-bold text-lg text-white">
                {t('header.cta')}
              </h3>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-[#00000073] transition-colors">
                <X className="w-4 h-4 text-[#797d86]" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {isSubmitted ? (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-8">
                  <div className="w-16 h-16 bg-[#00000073] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-[#6b8cae]" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-white mb-2">{t('form.success')}</h4>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { label: t('form.name'), key: 'name', type: 'text', placeholder: t('leadForm.placeholders.name') },
                    { label: t('form.phone'), key: 'phone', type: 'tel', placeholder: '+7 (999) 999-99-99' },
                    { label: t('form.telegram'), key: 'telegram', type: 'text', placeholder: t('leadForm.placeholders.telegram') },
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
                      placeholder={t('leadForm.placeholders.task')}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#6b8cae] text-white rounded-xl font-bold hover:bg-[#55789e] transition-all disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <><Send className="w-4 h-4" />{t('form.submit')}</>
                    )}
                  </button>

                  <p className="text-xs text-center text-[#797d86]">
                    {t('leadForm.privacyNote')}
                  </p>

                  {submitError ? (
                    <p className="text-xs text-center text-red-400">
                      {submitError}
                    </p>
                  ) : null}
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
