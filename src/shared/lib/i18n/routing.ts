import { defineRouting } from 'next-intl/routing';

/**
 * To add a new translation namespace (e.g. "dashboard"):
 * 1. Create `messages/<locale>/dashboard.json`
 * 2. Add "dashboard" to `i18nNamespaces` below
 * 3. Register its type in `src/global.d.ts` under `Messages`
 */
export const i18nNamespaces = ['common'] as const;

export type I18nNamespace = (typeof i18nNamespaces)[number];

export const routing = defineRouting({
    locales: ['uk', 'en'],
    defaultLocale: 'uk',
    localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];
