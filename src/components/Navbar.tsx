import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppLink } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Karya', href: '#showreel' },
  { label: 'Keahlian', href: '#layanan' },
  { label: 'Alur Kerja', href: '#alur' },
  { label: 'Diskusi', href: '#diskusi' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHref = buildWhatsAppLink(
    `Halo Losta Masta! Aku habis lihat portofolio videomu dan lagi butuh editor. Boleh ngobrol dulu?`
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Navigasi Utama"
        style={{
          backgroundColor: 'var(--nav-bg)',
          borderColor: scrolled ? 'var(--border-strong)' : 'var(--border-subtle)',
        }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-6 ${
          scrolled ? 'shadow-[0_12px_36px_rgba(0,0,0,0.16)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.55)]' : ''
        }`}
      >
        {/* Personal Brand Mark */}
        <a href="#top" className="group flex items-center gap-2.5 focus:outline-none">
          <span
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
              color: 'var(--accent)',
            }}
            className="relative flex h-8 w-8 items-center justify-center rounded-full border text-xs font-extrabold tracking-tight transition-transform duration-300 group-hover:scale-105"
          >
            LM
          </span>
          <span className="text-[15px] font-bold tracking-tight text-[var(--text-primary)]">
            {SITE_CONFIG.creatorName}
            <span className="hidden font-normal text-[var(--text-muted)] sm:inline"> · Video Editor</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Theme Toggle + CTA + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            className="surface-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
            className="hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-opacity duration-200 hover:opacity-90 sm:inline-flex"
          >
            Chat Pribadi
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="surface-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card mx-auto mt-2.5 max-w-6xl overflow-hidden rounded-3xl p-4 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold"
              >
                Chat Losta via WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
