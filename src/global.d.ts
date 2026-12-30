import type { Locale } from '@/shared/lib/i18n/routing';

// Import each default-locale namespace JSON and add it to `Messages` for type-safe translations.
import type common from '../messages/uk/common.json';

type Messages = {
    common: typeof common;
};

declare module 'next-intl' {
    interface AppConfig {
        Locale: Locale;
        Messages: Messages;
    }
}
