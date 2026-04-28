import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
  lang?: string;
}

export default function SEO({ 
  title = 'UR Dev — Разработка сайтов нового поколения',
  description = 'UR Dev — разработка сайтов нового поколения. От лендинга за 1 день до масштабных платформ. WOW дизайн, SEO, высокая скорость.',
  keywords = 'разработка сайтов, создание сайта под ключ, лендинг, интернет-магазин, корпоративный сайт, веб-студия',
  ogImage = '/images/hero-poster-dark.jpg',
  canonical = 'https://urdev.ru',
  lang = 'ru'
}: SEOProps) {
  return (
    <Helmet>
      <html lang={lang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />
      
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical} />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      <meta name="robots" content="index, follow" />
      <meta name="author" content="UR Dev" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#000000" />
    </Helmet>
  );
}
