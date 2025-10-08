'use client';

import { useRouter, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useTransition } from "react";

export default function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();
    const locale = useLocale();
    const [isPending, startTransition] = useTransition();

    const changeLocale = (nextLocale: string) => {
        startTransition(() => {
            router.replace(pathname, { locale: nextLocale });
        });
    };

    return (
        <div className="flex gap-4">
            <button
                onClick={() => changeLocale('en')}
                disabled={isPending}
                className={locale === 'en' ? 'text-lime-600' : 'hover:text-lime-600'}
            >
                EN
            </button>
            <button
                onClick={() => changeLocale('id')}
                disabled={isPending}
                className={locale === 'id' ? 'text-lime-600' : 'hover:text-lime-600'}
            >
                ID
            </button>
        </div>
    );
}