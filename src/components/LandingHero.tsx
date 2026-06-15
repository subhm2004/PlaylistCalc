import { useLanguage } from '../contexts/LanguageContext';

export default function LandingHero() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-2xl px-4 pt-10 pb-2 text-center sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
        {t('heroTitle')}
        <span className="text-yt-red">{t('heroTitleHighlight')}</span>
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
        {t('heroDesc')}
      </p>
    </section>
  );
}
