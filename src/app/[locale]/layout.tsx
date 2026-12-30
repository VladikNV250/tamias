import '../globals.css';

import type { Metadata } from 'next';
import { Inter, Manrope, Roboto_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';

import { routing } from '@/shared/lib/i18n/routing';

import { QueryProvider } from '../_providers/query-provider';

const inter = Inter({
    variable: '--font-inter',
    subsets: ['latin', 'cyrillic'],
});

const manrope = Manrope({
    variable: '--font-manrope',
    subsets: ['latin', 'cyrillic'],
});

const robotoMono = Roboto_Mono({
    variable: '--font-roboto-mono',
    subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
    title: 'Tamias',
    description: 'Cash Flow Manager',
};

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    return (
        <html
            lang={locale}
            className={`${inter.variable} ${manrope.variable} ${robotoMono.variable} h-full antialiased`}
        >
            <body className="flex min-h-full flex-col">
                <NextIntlClientProvider>
                    <QueryProvider>{children}</QueryProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
