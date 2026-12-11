import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, MessageCircle, Workflow } from 'lucide-react';
import { FAQ_ITEMS, PROCESS_STEPS, buildWhatsAppLink } from '../data/portfolio';

export function ProcessAndPricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const waDiscussHref = buildWhatsAppLink(
    `Halo Losta Masta! Aku mau tanya estimasi & diskusi kebutuhan edit videoku. Boleh ngobrol dulu?`
  );

  return (
    <>
      {/* 4-Step Personal Workflow */}
      <section id="alur" className="relative scroll-mt-24 border-t border-[var(--border-subtle)] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div
              style={{ color: 'var(--accent)' }}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase"
            >
              <Workflow className="h-3.5 w-3.5" />
              Cara Kerjanya Simpel
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
              Kamu fokus rekam &amp; jualan, biar aku yang edit.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.38, delay: idx * 0.05 }}
                className="surface-card relative rounded-3xl p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: 'var(--accent)' }} className="font-mono text-sm font-bold">
                    {item.step}
                  </span>
                  <span className="ml-4 h-px flex-1 bg-[var(--border-subtle)]" />
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Chat Inquiry (No Fixed Pricelist) + FAQ */}
      <section id="diskusi" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Clean Direct Chat Card */}
          <div className="surface-card mx-auto max-w-4xl rounded-3xl p-7 text-center shadow-sm sm:p-11">
            <span
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)',
              }}
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold tracking-wider uppercase"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Harga &amp; Jadwal via Chat Pribadi
            </span>

            <h2 className="mt-4 text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              Mau tes 1 video dulu atau rutin bulanan? Ngobrol langsung aja.
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Biaya edit selalu aku sesuaikan sama durasi, gaya visual yang kamu pilih (Talking-Head, Motion Sederhana, Animasi, atau 3D), dan jumlah videonya — jadi lebih fair dan nggak ada biaya yang nggak perlu.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={waDiscussHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold shadow-md transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                Tanya Harga &amp; Slot via WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Personal FAQ */}
          <div className="mx-auto mt-16 max-w-3xl">
            <h3 className="text-center text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Yang Sering Ditanyain Klien
            </h3>

            <div className="mt-8 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="surface-card overflow-hidden rounded-2xl shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-pill)] sm:px-6 sm:py-5 sm:text-base"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        style={{ color: 'var(--accent)' }}
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="border-t border-[var(--border-subtle)] px-5 pt-3 pb-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:px-6">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
