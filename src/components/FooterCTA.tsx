import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppLink } from '../data/portfolio';

export function FooterCTA() {
  const waHref = buildWhatsAppLink(
    `Halo Losta Masta! Aku punya raw footage / ide konten dan butuh bantuan edit. Boleh diskusi sekarang?`
  );

  return (
    <footer className="relative pt-8 pb-12 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Clean Final Conversion Banner */}
        <div className="surface-card relative overflow-hidden rounded-[32px] px-6 py-14 text-center shadow-sm sm:px-12 sm:py-20">
          <div className="relative mx-auto max-w-2xl">
            <p
              style={{ color: 'var(--accent)' }}
              className="text-xs font-bold tracking-[0.18em] uppercase"
            >
              Let&apos;s Work Together
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
              Lagi cari editor yang enak diajak diskusi?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Kirim aja bahan mentah atau ide kasarmu lewat WhatsApp. Kita obrolin bareng gaya mana yang paling pas buat akun atau bisnismu — bebas tanya-tanya dulu.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold shadow-lg transition-opacity hover:opacity-90 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Losta Masta via WA
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="surface-pill inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] sm:w-auto"
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" />
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>

        {/* Minimal Personal Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 text-xs text-[var(--text-muted)] sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[var(--text-primary)]">{SITE_CONFIG.creatorName}</span>
            <span>·</span>
            <span>{SITE_CONFIG.location}</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: 'var(--accent)' }}
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              {SITE_CONFIG.instagramHandle}
            </a>
            <a href="#showreel" className="transition-colors hover:text-[var(--text-primary)]">
              Karya
            </a>
            <a href="#diskusi" className="transition-colors hover:text-[var(--text-primary)]">
              Diskusi
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
