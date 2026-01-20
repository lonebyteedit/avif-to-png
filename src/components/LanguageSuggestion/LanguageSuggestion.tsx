import { createSignal, onMount, Show } from 'solid-js';
import * as styles from './LanguageSuggestion.css';
import * as buttonStyles from '../MainInterface/ui/Button/Button.css';
import { LANGUAGE_LIST, defaultLocale } from '../../i18n/languageList';
import Button from '../MainInterface/ui/Button/Button';
import LanguageIcon from '~icons/fa6-solid/language';
import XMarkIcon from '~icons/fa6-solid/xmark';
import ArrowRightIcon from '~icons/fa6-solid/arrow-right';

export default function LanguageSuggestion() {
    const [suggestion, setSuggestion] = createSignal<{ name: string; url: string } | null>(null);

    const LANGUAGE_PREFIX_MAP: Record<string, string> = {
        'zh-hans': 'zh',
        'pt-PT': 'pt',
        'nb-NO': 'nb',
    };

    const STORAGE_KEY = 'language-suggestion-dismissed';
    const COOLDOWN_PERIOD = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

    onMount(() => {
        const lastDismissed = localStorage.getItem(STORAGE_KEY);
        if (lastDismissed) {
            const timePassed = Date.now() - parseInt(lastDismissed, 10);
            if (timePassed < COOLDOWN_PERIOD) return;
        }

        const currentLang = document.documentElement.lang;
        if (!currentLang) return;

        const path = window.location.pathname;
        const isHomePage = path === '/' || LANGUAGE_LIST.some(l => path === `/${l.code}/` || path === `/${l.code}`);

        if (!isHomePage) return;

        const firstBrowserLang = navigator.languages ? navigator.languages[0] : navigator.language;
        // console.log("firstBrowserLang", firstBrowserLang);


        let matchedLanguage = null;

        if (firstBrowserLang) {
            const exactMatch = LANGUAGE_LIST.find(l => l.code === firstBrowserLang);
            if (exactMatch) {
                matchedLanguage = exactMatch;
            }
            else {
                matchedLanguage = LANGUAGE_LIST.find(l => {
                    const searchTarget = LANGUAGE_PREFIX_MAP[l.code] || l.code;
                    return firstBrowserLang === searchTarget || firstBrowserLang.startsWith(searchTarget + '-');
                });
            }
        }

        if (matchedLanguage && matchedLanguage.code !== currentLang) {
            const newUrl = matchedLanguage.code === defaultLocale ? '/' : `/${matchedLanguage.code}/`;
            setSuggestion({
                name: matchedLanguage.name,
                url: newUrl
            });
        }
    });

    const handleDismiss = () => {
        setSuggestion(null);
        localStorage.setItem(STORAGE_KEY, Date.now().toString());
    };

    return (
        <Show when={suggestion()}>
            {(s) => (
                <div class={styles.container} dir="ltr">
                    <button class={styles.close_button} onClick={handleDismiss} title="Close">
                        <XMarkIcon />
                    </button>

                    <div class={styles.header}>
                        <span class={styles.icon}><LanguageIcon /></span>
                        <div class={styles.text_content}>
                            <span class={styles.title}>Change language to <bdi>{s().name}</bdi> ?</span>
                        </div>
                    </div>

                    <div class={styles.actions}>
                        <a
                            href={s().url}
                            target="_blank"
                            class={`${buttonStyles.btn} ${buttonStyles.sm}`}
                        >
                            Switch to <bdi>{s().name}</bdi> <ArrowRightIcon />
                        </a>
                        <Button variant="text" onClick={handleDismiss} style={{ color: "var(--text-secondary)" }}>
                            No, thanks
                        </Button>
                    </div>
                </div>
            )}
        </Show>
    );
}