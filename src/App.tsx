import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { VideoLightbox } from './components/VideoLightbox';
import { ServicesBento } from './components/ServicesBento';
import { ProcessAndPricing } from './components/ProcessAndPricing';
import { FooterCTA } from './components/FooterCTA';
import { PORTFOLIO_VIDEOS, PortfolioVideo } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('lm-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activeVideo, setActiveVideo] = useState<PortfolioVideo | null>(null);
  const [playlist, setPlaylist] = useState<PortfolioVideo[]>(PORTFOLIO_VIDEOS);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('lm-theme', theme);
  }, [theme]);

  const handleOpenVideo = (video: PortfolioVideo, currentList?: PortfolioVideo[]) => {
    setPlaylist(currentList && currentList.length > 0 ? currentList : PORTFOLIO_VIDEOS);
    setActiveVideo(video);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-200">
        <Navbar
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />
        <main>
          <HeroSection onSelectVideo={(video) => handleOpenVideo(video, PORTFOLIO_VIDEOS)} />
          <PortfolioShowcase onSelectVideo={handleOpenVideo} />
          <ServicesBento />
          <ProcessAndPricing />
        </main>
        <FooterCTA />

        <VideoLightbox
          video={activeVideo}
          playlist={playlist}
          onClose={() => setActiveVideo(null)}
          onChangeVideo={(next) => setActiveVideo(next)}
        />
      </div>
    </MotionConfig>
  );
}
