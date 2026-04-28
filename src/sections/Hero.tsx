import { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenForm: () => void;
}


const codeLines = [
  "import { motion } from 'framer-motion';",
  "import { useState } from 'react';",
  '',
  'const Hero = () => {',
  '  const [speed, setSpeed] = useState(300);',
  '',
  '  return (',
  '    <section className="f1-engine">',
  '      <Launch speed={speed} turbo />',
  '      <SEO rank="#1" engine="google" />',
  '    </section>',
  '  );',
  '};',
  '',
  'export default Hero;',
];

function CodeTyping() {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (currentLine >= codeLines.length) return;
    const line = codeLines[currentLine];
    if (currentChar <= line.length) {
      const timer = setTimeout(() => {
        setDisplayed(prev => {
          const next = [...prev];
          next[currentLine] = line.slice(0, currentChar);
          return next;
        });
        setCurrentChar(currentChar + 1);
      }, 25);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setCurrentLine(currentLine + 1);
        setCurrentChar(0);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [currentLine, currentChar]);

  return (
    <div className="font-mono text-[10px] sm:text-xs leading-relaxed text-white/70 select-none">
      {displayed.map((line, i) => (
        <div key={i} className="whitespace-pre">
          <span className="text-white/35 mr-2">{(i + 1).toString().padStart(2, '0')}</span>
          <span dangerouslySetInnerHTML={{
            __html: line
              .replace(/import|from|const|return|export default/g, '<span class="text-[#c678dd]">$&</span>')
              .replace(/useState|useEffect|useRef/g, '<span class="text-[#61afef]">$&</span>')
              .replace(/true|300|"#1"/g, '<span class="text-[#98c379]">$&</span>')
              .replace(/className/g, '<span class="text-[#e06c75]">$&</span>')
              .replace(/&quot;(.*?)&quot;/g, '<span class="text-[#98c379]">"$1"</span>')
          }} />
          {i === currentLine && currentChar <= codeLines[currentLine]?.length && (
            <span className="inline-block w-2 h-4 bg-[#6b8cae]/70 ml-0.5 animate-pulse align-middle" />
          )}
        </div>
      ))}
      {/* Cursor on current empty line */}
      {currentLine < codeLines.length && currentChar === 0 && displayed.length === currentLine && (
        <div className="whitespace-pre">
          <span className="text-white/20 mr-2">{(currentLine + 1).toString().padStart(2, '0')}</span>
          <span className="inline-block w-2 h-4 bg-[#6b8cae]/90 animate-pulse align-middle" />
        </div>
      )}
    </div>
  );
}

export default function Hero({ onOpenForm }: HeroProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastVideoTimeRef = useRef(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [typingCycle, setTypingCycle] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const ensurePlayback = () => {
      void video.play().catch(() => {});
    };

    // Force reload + playback on each navigation to this route.
    setIsVideoLoaded(false);
    video.pause();
    video.currentTime = 0;
    video.load();
    ensurePlayback();
    const delayedPlayId = window.setTimeout(ensurePlayback, 120);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && video.paused) {
        ensurePlayback();
      }
    };

    const onPageShow = () => {
      if (video.paused) {
        ensurePlayback();
      }
    };

    video.addEventListener('canplay', ensurePlayback);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pageshow', onPageShow);

    return () => {
      window.clearTimeout(delayedPlayId);
      video.removeEventListener('canplay', ensurePlayback);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [pathname]);

  return (
    <section className="relative flex items-start justify-center overflow-hidden bg-[#0c0606]">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster-dark.jpg"
          onLoadedData={() => setIsVideoLoaded(true)}
          onLoadedMetadata={() => {
            lastVideoTimeRef.current = 0;
          }}
          onTimeUpdate={(event) => {
            const currentTime = event.currentTarget.currentTime;
            const previousTime = lastVideoTimeRef.current;

            // With loop enabled, ended event may not fire in some browsers.
            // Detect wrap-around from end to start and restart typing animation.
            if (previousTime > 0.25 && currentTime + 0.25 < previousTime) {
              setTypingCycle((prev) => prev + 1);
            }

            lastVideoTimeRef.current = currentTime;
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src="/videos/hero-f1-new.mp4" type="video/mp4" media="(min-width: 768px)" />
          <source src="/videos/hero-f1-mobile.mp4" type="video/mp4" />
        </video>

        {/* Readability overlay */}
        <div className="absolute inset-0 bg-black/45" />
        
        {/* Bottom gradient to soften section transition */}
        <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-b from-transparent via-[#0c0606]/70 to-[#0c0606]" />
      </div>

      {/* Code typing overlay - right side */}
      <div className="hidden lg:block absolute right-8 xl:right-16 top-1/2 -translate-y-1/2 z-[5] w-[380px] xl:w-[420px]">
        <div className="rounded-xl bg-black/70 backdrop-blur-md border border-[#ffffff2e] p-4 shadow-2xl">
          <div className="flex items-center gap-1.5 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-2 text-[10px] text-white/60 font-mono">Hero.tsx — urdev-project</span>
          </div>
          <CodeTyping key={typingCycle} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 pt-20 lg:pt-24 pb-4 lg:pb-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-[#ffffff2e] mb-8"
          >
            <span className="w-2 h-2 bg-[#6b8cae] rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white/90">
              {t('hero.badge')}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-4 leading-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]"
          >
            {t('hero.title')}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl sm:text-2xl md:text-3xl text-[#9ec1ea] font-display font-semibold mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-base sm:text-lg font-medium text-white/85 mb-10 max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            {t('hero.description')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 lg:mb-12"
          >
            <button
              onClick={onOpenForm}
              className="group flex items-center gap-2 px-8 py-4 bg-[#6b8cae] text-white rounded-2xl font-bold hover:bg-[#55789e] transition-all duration-300"
            >
              {t('hero.ctaPrimary')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <Link
              to="/contacts"
              className="flex items-center gap-2 px-8 py-4 bg-[#00000073] text-white rounded-2xl font-semibold border border-[#ffffff2e] hover:bg-[#00000073] hover:border-[#ffffff2e] transition-all duration-300"
            >
              {t('hero.ctaSecondary')}
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {[
              { value: '50+', label: t('trust.projectsDesc') },
              { value: '1 день', label: t('trust.speedDesc') },
              { value: '100%', label: t('trust.adaptiveDesc') },
              { value: '90+', label: 'PageSpeed' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 rounded-xl bg-[#00000073] border border-[#ffffff2e] backdrop-blur-sm">
                <div className="font-display font-bold text-2xl sm:text-3xl text-[#6b8cae] mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/85">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>


    </section>
  );
}
