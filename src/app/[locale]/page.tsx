import { useTranslations } from 'next-intl';

export default function HomePage() {
    const t = useTranslations('common');

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight">{t('appName')}</h1>
            <p className="mt-2 text-lg text-neutral-500">{t('tagline')}</p>
            <p className="mt-6 text-base">{t('welcome')}</p>
            <p className="mt-1 text-sm text-neutral-400">{t('description')}</p>
        </main>
    );
}
