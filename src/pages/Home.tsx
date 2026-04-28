import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import Hero from '../sections/Hero';
import Trust from '../sections/Trust';
import Services from '../sections/Services';
import Cases from '../sections/Cases';
import WhyUs from '../sections/WhyUs';
import Process from '../sections/Process';
import Calculator from '../sections/Calculator';
import FAQ from '../sections/FAQ';
import FinalCTA from '../sections/FinalCTA';
import LeadForm from '../components/LeadForm';

export default function Home() {
  const { t, i18n } = useTranslation();
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <SEO
        title={t('seo.home.title')}
        description={t('seo.home.description')}
        lang={i18n.language}
      />
      <Hero onOpenForm={() => setIsFormOpen(true)} />
      <Trust />
      <Services />
      <Cases />
      <WhyUs />
      <Process />
      <Calculator onOpenForm={() => setIsFormOpen(true)} />
      <FAQ />
      <FinalCTA onOpenForm={() => setIsFormOpen(true)} />
      <LeadForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} source="homepage" />
    </>
  );
}
