import { locale as rootLocale } from 'next/root-params';
import { hasLocale } from 'next-intl';

import { type Locale, routing } from './routing';

export async function getUserLocale(explicitLocale?: string): Promise<Locale> {
    const requested = explicitLocale ?? (await rootLocale().catch(() => undefined));

    return hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
}
