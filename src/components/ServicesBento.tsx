import { motion } from 'framer-motion';
import { Clapperboard, Cpu, Sparkles, Box, Layers } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

const ICON_MAP: Record<string, typeof Clapperboard> = {
  'svc-talking-head': Clapperboard,
  'svc-motion': Cpu,
  'svc-storytelling': Sparkles,
  'svc-brand3d': Box,
};

export function ServicesBento() {
  return (
    <section id="layanan" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div
            style={{ color: 'var(--accent)' }}
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase"
          >
            <Layers className="h-3.5 w-3.5" />
            Yang Biasa Aku Kerjain
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            Mau ngomong depan kamera atau full animasi? Bisa semua.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Setiap video aku garap di 60fps dengan pacing rapat, tipografi tajam tanpa blur, dan foley SFX bersih biar nyaman dilihat dari speaker HP.
          </p>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {SERVICES.map((svc, idx) => {
            const Icon = ICON_MAP[svc.id] ?? Sparkles;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`surface-card group relative overflow-hidden rounded-3xl p-6 shadow-sm transition-colors duration-300 hover:border-[var(--accent-border)] sm:p-8 ${svc.spanClass}`}
              >
                <div className="relative flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                        {svc.badge}
                      </span>
                      <span
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          borderColor: 'var(--accent-border)',
                          color: 'var(--accent)',
                        }}
                        className="flex h-10 w-10 items-center justify-center rounded-2xl border"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                      {svc.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {svc.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {svc.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="surface-pill rounded-full px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
