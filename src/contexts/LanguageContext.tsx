import {createContext, type ReactNode, useContext, useMemo, useState} from 'react'


type Lang = 'de' | 'en'


interface LanguageContextValue {
    lang: Lang
    toggle: () => void
    setLang: (l: Lang) => void
    t: (key: string) => string
}


const strings: Record<Lang, Record<string, string>> = {
    de: {
        news: 'News',
        categories: 'Kategorien',
        language: 'Sprache',
        search: 'Suche',
        sources: 'Quellen',
        topic: 'Thema',
        amount: 'Anzahl',
        scrollTop: 'Nach oben',
        noResults: 'Keine Ergebnisse',
    },
    en: {
        news: 'News',
        categories: 'Categories',
        language: 'Language',
        search: 'Search',
        sources: 'Sources',
        topic: 'Topic',
        amount: 'Amount',
        scrollTop: 'Scroll to top',
        noResults: 'No results',
    }
}


const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)


export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>('de')
    const toggle = () => setLang(prev => (prev === 'de' ? 'en' : 'de'))
    const t = (key: string) => strings[lang][key] ?? key
    const value = useMemo(() => ({ lang, toggle, setLang, t }), [lang])
    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}


export function useLanguage() {
    const ctx = useContext(LanguageContext)
    if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
    return ctx
}