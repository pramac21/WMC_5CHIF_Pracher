import { useEffect, useMemo, useState } from 'react'
import { gnews } from '../services/api'
import type {NewsItem, Topic} from '../types/news'


interface Params {
    topic: Topic
    max: number
    lang: 'de' | 'en'
}


export function useNewsData({ topic, max, lang }: Params) {
    const [items, setItems] = useState<NewsItem[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)


    useEffect(() => {
        let cancelled = false
        async function load() {
            try {
                setLoading(true)
                setError(null)
                const { data } = await gnews.get('/top-headlines', {
                    params: { topic, lang, max }
                })
                if (!cancelled) setItems(data.articles as NewsItem[])
            } catch (e: any) {
                if (!cancelled) setError(e?.message ?? 'Unknown error')
            } finally {
                if (!cancelled) setLoading(false)
            }
        }
        load()
        return () => { cancelled = true }
    }, [topic, max, lang])


    const sources = useMemo(() => Array.from(new Set(items.map(i => i.source.name))).sort(), [items])


    return { items, loading, error, sources }
}