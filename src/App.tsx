import { useEffect, useRef, useState } from 'react';
import { Apple, Calculator, CalendarClock, Coffee, FolderGit2, Heart, ListOrdered, ScanLine, ShieldCheck, Smartphone, Volume2, type LucideIcon } from 'lucide-react';
import { LANGS, applyLang, detectLang, dicts, type Lang } from './i18n';
import icon from './assets/icon.webp';
import overviewShot from './assets/screenshots/overview_screen_no_alarms.webp';
import newAlarmShot from './assets/screenshots/new_alarm_screen.webp';
import pickChallengeShot from './assets/screenshots/pick_challenge_screen.webp';
import scanObjectShot from './assets/screenshots/scan_object_screen.webp';
import verifyShot from './assets/screenshots/verify_scan_object_screen.webp';
import settingsShot from './assets/screenshots/settings_screen.webp';
import { APP_DEMO_URL, iframeRef, listenDemoAppReady, updateDemoAppLocale } from './demo';

const shots = [overviewShot, newAlarmShot, pickChallengeShot, scanObjectShot, verifyShot, settingsShot];

const releasesUrl = import.meta.env.VITE_RELEASES_URL ?? '#';
const kofiUrl = import.meta.env.VITE_KOFI_URL;
const githubSponsorsUrl = import.meta.env.VITE_GITHUB_SPONSORS_URL;

const downloads: { label: string; subKey: 'androidSub' | 'iosSub'; href?: string; icon: LucideIcon; variants?: { label: string; href: string }[] }[] = [
  {
    label: 'Android',
    subKey: 'androidSub',
    href: import.meta.env.VITE_DOWNLOAD_ANDROID,
    icon: Smartphone,
    variants: [
      { label: 'arm64-v8a', href: import.meta.env.VITE_DOWNLOAD_ANDROID_ARM64 },
      { label: 'armeabi-v7a', href: import.meta.env.VITE_DOWNLOAD_ANDROID_ARMV7 },
      { label: 'x86_64', href: import.meta.env.VITE_DOWNLOAD_ANDROID_X86_64 },
      { label: 'universal', href: import.meta.env.VITE_DOWNLOAD_ANDROID },
    ].filter((v): v is { label: string; href: string } => Boolean(v.href)),
  },
  {
    label: 'iOS',
    subKey: 'iosSub',
    href: import.meta.env.VITE_DOWNLOAD_IOS,
    icon: Apple,
  },
];

const featureIcons: LucideIcon[] = [ScanLine, Calculator, ListOrdered, ShieldCheck, Volume2, CalendarClock];

function LinkButton({ href, children, primary }: { href: string; children: React.ReactNode; primary?: boolean }) {
  if (!href) return null;
  return (
    <a
      href={href}
      className={
        primary
          ? 'inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-brand-light'
          : 'inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-700 px-6 py-3 text-sm font-semibold text-neutral-100 transition hover:border-brand hover:text-brand'
      }
    >
      {children}
    </a>
  );
}

function PhoneFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[2.25rem] border border-neutral-600 bg-neutral-800 p-2.5 shadow-2xl shadow-black/60 ${className}`}>
      <div className="absolute -left-[3px] top-[18%] h-6 w-[3px] rounded-full bg-neutral-600" />
      <div className="absolute -left-[3px] top-[26%] h-10 w-[3px] rounded-full bg-neutral-600" />
      <div className="absolute -left-[3px] top-[38%] h-10 w-[3px] rounded-full bg-neutral-600" />
      <div className="absolute -right-[3px] top-[28%] h-14 w-[3px] rounded-full bg-neutral-600" />
      <div className="relative overflow-hidden rounded-[1.1rem] bg-black">
        {children}
      </div>
    </div>
  );
}

function PhoneScreenshot({ src, alt, className, loading = 'lazy' }: { src: string; alt: string; className?: string; loading?: 'lazy' | 'eager' }) {
  return (
    <PhoneFrame className={className}>
      <img src={src} alt={alt} loading={loading} decoding="async" className="aspect-[750/1334] w-full object-cover object-top" />
    </PhoneFrame>
  );
}

function LangSwitcher({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div className="flex items-center rounded-lg border border-neutral-700 text-xs font-semibold">
      {LANGS.map((l, i) => (
        <button
          key={l.code}
          lang={l.code}
          aria-label={l.name}
          aria-pressed={lang === l.code}
          onClick={() => onChange(l.code)}
          className={`px-2.5 py-1.5 transition ${i > 0 ? 'border-l border-neutral-700' : ''
            } ${lang === l.code ? 'bg-brand text-neutral-950' : 'text-neutral-400 hover:text-neutral-100'
            } ${i === 0 ? 'rounded-l-lg' : 'rounded-r-lg'}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectLang);
  const [demoSrc] = useState(() => {
    if (!APP_DEMO_URL) return '';
    const initial = detectLang();
    return `${APP_DEMO_URL}${APP_DEMO_URL.includes('?') ? '&' : '?'}lang=${initial}`;
  });
  const t = dicts[lang];

  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [instant, setInstant] = useState(false);
  const [stepPx, setStepPx] = useState(0);
  const [demoFailed, setDemoFailed] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const demoTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `SnapWake — ${t.hero.title}`;
  }, [lang, t.hero.title]);

  useEffect(() => {
    if (!APP_DEMO_URL || demoFailed) return;
    demoTimerRef.current = window.setTimeout(() => setDemoFailed(true), 15000);
    return () => window.clearTimeout(demoTimerRef.current);
  }, [demoFailed]);

  useEffect(() => {
    return listenDemoAppReady((ready) => {
      if (ready) {
        window.clearTimeout(demoTimerRef.current);
        setDemoFailed(false);
        updateDemoAppLocale(lang);
      }
    });
  });

  useEffect(() => {
    setDemoFailed(false);
  }, [lang]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const kids = track.children;
      if (kids.length >= 2) {
        setStepPx((kids[1] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft);
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.children[0]) ro.observe(track.children[0]);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    if (paused || stepPx === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % (shots.length + 1)), 2600);
    return () => clearTimeout(id);
  }, [step, paused, stepPx]);

  useEffect(() => {
    if (step !== shots.length) return;
    const id = setTimeout(() => {
      setInstant(true);
      setStep(0);
      requestAnimationFrame(() => setInstant(false));
    }, 700);
    return () => clearTimeout(id);
  }, [step]);

  const changeLang = (l: Lang) => {
    setLang(l);
    applyLang(l);
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-100 antialiased">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-neutral-800/60 bg-neutral-950/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <img src={icon} alt="" className="w-6" />
            SnapWake
          </a>
          <div className="hidden items-center gap-8 text-sm text-neutral-400 md:flex">
            <a href="#features" className="transition hover:text-neutral-100">{t.nav.features}</a>
            {APP_DEMO_URL && <a href="#demo" className="transition hover:text-neutral-100">{t.demo.nav}</a>}
            <a href="#download" className="transition hover:text-neutral-100">{t.nav.download}</a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={releasesUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg p-2 text-neutral-400 transition hover:text-brand"
            >
              <FolderGit2 className="h-5 w-5" />
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-40 pb-24">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand">
            {t.hero.badge}
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-400">
            {t.hero.subtitle}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LinkButton href="#download" primary>
              {t.hero.cta}
            </LinkButton>
            {APP_DEMO_URL && <LinkButton href="#demo">{t.demo.title}</LinkButton>}
            <a
              href="#features"
              className="text-sm font-semibold text-neutral-400 underline-offset-4 hover:text-neutral-100 hover:underline"
            >
              {t.hero.learnMore}
            </a>
          </div>
          <div className="relative mx-auto mt-16 flex max-w-md items-end justify-center">
            <PhoneScreenshot
              src={newAlarmShot}
              alt={t.hero.alarmAlt}
              loading="eager"
              className="w-36 -rotate-6 sm:w-44"
            />
            <PhoneScreenshot
              src={verifyShot}
              alt={t.hero.verificationAlt}
              loading="eager"
              className="z-10 -ml-8 w-40 rotate-3 sm:-ml-12 sm:w-52"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            {t.features.title}
          </h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((f, i) => {
              const FeatureIcon = featureIcons[i];
              return (
                <div
                  key={f.title}
                  className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition hover:border-brand/40"
                >
                  {FeatureIcon && (
                    <FeatureIcon className="mb-4 h-6 w-6 text-brand" aria-hidden="true" />
                  )}
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{f.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {APP_DEMO_URL && (
        <section id="demo" aria-labelledby="demo-title" className="scroll-mt-20 px-6 pb-12">
          <div className="mx-auto grid max-w-4xl items-center gap-8 rounded-3xl border border-neutral-800 bg-neutral-900/60 p-4 sm:p-8 md:grid-cols-[1fr_minmax(0,25rem)] md:gap-10">
            <div className="px-2 pt-4 text-center md:px-0 md:pt-0 md:text-left">
              <h2 id="demo-title" className="text-3xl font-bold tracking-tight sm:text-4xl">{t.demo.title}</h2>
              <p className="mt-4 text-neutral-400">{t.demo.body}</p>
              <a href={APP_DEMO_URL} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-semibold text-brand underline-offset-4 hover:underline">
                {t.demo.open}
              </a>
            </div>
            <PhoneFrame className="mx-auto w-full max-w-[25rem]">
              {demoFailed ? (
                <div className="flex h-[clamp(28rem,85svh,43rem)] flex-col items-center justify-center gap-4 px-6 text-center text-sm text-neutral-400">
                  <p>{t.demo.unavailable}</p>
                  <a href={APP_DEMO_URL} target="_blank" rel="noreferrer" className="font-semibold text-brand underline-offset-4 hover:underline">
                    {t.demo.open}
                  </a>
                </div>
              ) : (
                <iframe
                  src={demoSrc}
                  ref={iframeRef}
                  title={t.demo.frameTitle}
                  loading="eager"
                  onError={() => setDemoFailed(true)}
                  className="block h-[clamp(28rem,85svh,43rem)] w-full border-0"
                />
              )}
            </PhoneFrame>
          </div>
        </section>
      )}

      {/* Screenshots */}
      {(!APP_DEMO_URL || demoFailed) && (
        <section className="overflow-hidden px-6 py-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
              {t.gallery.title}
            </h2>
          </div>
          <div className="relative -mx-6 mt-7 overflow-hidden px-6 py-8">
            <div
              ref={trackRef}
              className="relative flex w-max gap-6"
              style={{
                transform: `translateX(-${step * stepPx}px)`,
                transition: instant ? 'none' : 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {[...shots, ...shots].map((src, i) => (
                <figure
                  key={`${src}-${i}`}
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                  className="w-36 shrink-0 transition-transform duration-500 hover:scale-105 sm:w-44"
                >
                  <PhoneScreenshot src={src} alt={t.gallery.items[i % shots.length]} />
                  <figcaption className="mt-3 min-h-8 text-center text-xs leading-relaxed text-neutral-500">
                    {t.gallery.items[i % shots.length]}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-neutral-950 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-neutral-950 to-transparent" />
          </div>
        </section>
      )}

      {/* Download */}
      <section id="download" className="px-6 py-6">
        <div className="mx-auto max-w-4xl rounded-3xl border border-neutral-800 bg-neutral-900/60 p-10 text-center sm:p-14">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.download.title}</h2>
          <p className="mx-auto mt-4 max-w-md text-neutral-400">
            {t.download.subtitle}
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {downloads.map((d) => (
              <div
                key={d.label}
                className="group rounded-2xl border border-neutral-800 p-6 transition hover:border-brand/60 hover:bg-neutral-800/40"
              >
                <d.icon className="mx-auto h-8 w-8 text-neutral-300 transition group-hover:text-brand" aria-hidden="true" />
                <div className="mt-4 font-semibold">{d.label}</div>
                <div className="mt-1 text-xs text-neutral-500">{t.download[d.subKey]}</div>
                <a
                  href={d.href ?? releasesUrl}
                  className="mt-3 inline-block text-sm font-medium text-brand underline-offset-4 hover:underline"
                >
                  {t.download.cta}
                </a>
                {d.variants && d.variants.length > 0 && (
                  <div className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs">
                    {d.variants.map((v) => (
                      <a
                        key={v.label}
                        href={v.href}
                        className="text-neutral-500 underline-offset-2 hover:text-brand-light hover:underline"
                      >
                        {v.label === 'universal' ? t.download.universal : v.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <a
            href={releasesUrl}
            className="mt-8 inline-block text-sm text-neutral-500 underline-offset-4 hover:text-neutral-300 hover:underline"
          >
            {t.download.allReleases}
          </a>
        </div>
      </section>

      {(kofiUrl || githubSponsorsUrl) && (
        <section aria-labelledby="support-title" className="px-6 pt-6 pb-12 text-center">
          <h2 id="support-title" className="text-2xl font-bold tracking-tight">
            {t.support.title}
          </h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <LinkButton href={kofiUrl}>
              <Coffee className="h-4 w-4 shrink-0" aria-hidden="true" />
              Ko-fi
            </LinkButton>
            <LinkButton href={githubSponsorsUrl}>
              <Heart className="h-4 w-4 shrink-0" aria-hidden="true" />
              GitHub Sponsors
            </LinkButton>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-neutral-800/60 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-neutral-500 sm:flex-row">
          <span>© {new Date().getFullYear()} SnapWake — {t.footer.rights}</span>
          <div className="flex items-center gap-6">
            <LangSwitcher lang={lang} onChange={changeLang} />
            <a href={releasesUrl} className="hover:text-neutral-300">{t.footer.releases}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
