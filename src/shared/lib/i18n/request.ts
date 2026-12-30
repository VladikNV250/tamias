import { getRequestConfig, type RequestConfig } from 'next-intl/server';

import { type I18nNamespace, i18nNamespaces, type Locale, routing } from './routing';
import { getUserLocale } from './utils';

const loadTranslations = async (locale: Locale, ns: I18nNamespace) => {
    try {
        return (await import(`../../../../messages/${locale}/${ns}.json`)).default;
    } catch {
        return (await import(`../../../../messages/${routing.defaultLocale}/${ns}.json`)).default;
    }
};

export default getRequestConfig(async ({ locale: explicitLocale }) => {
    const locale = await getUserLocale(explicitLocale);

    const config: RequestConfig = {
        locale,
        messages: {},
    };

    for (const ns of i18nNamespaces) {
        if (config.messages) {
            config.messages[ns] = await loadTranslations(locale, ns);
        }
    }

    return config;
});
