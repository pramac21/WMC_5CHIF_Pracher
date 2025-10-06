import { useMemo, useState } from 'react'
import { Alert, Box, CircularProgress, Container, Typography } from '@mui/material'
import NewsCard from "../components/NewsCard.tsx"
import SearchBar from "../components/SearchBar.tsx"
import FilterBar from "../components/FilterBar.tsx"
import ScrollToTopFab from "../components/ScrollToTopFab.tsx"
import { useNewsData } from "../hooks/useNewsData.ts"
import {useLanguage} from "../contexts/LanguageContext.tsx"
import type {Topic} from '../types/news'

export default function News() {
    const { lang, t } = useLanguage()
    const [topic] = useState<Topic>('technology')
    const [max] = useState<number>(10)
    const { items, loading, error, sources } = useNewsData({ topic, max, lang })


    const [query, setQuery] = useState('')
    const [selectedSource, setSelectedSource] = useState<'all' | string>('all')


    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        return items.filter(i => {
            const matchesQuery = !q || i.title.toLowerCase().includes(q) || i.description?.toLowerCase().includes(q) || i.content?.toLowerCase().includes(q)
            const matchesSource = selectedSource === 'all' || i.source.name === selectedSource
            return matchesQuery && matchesSource
        })
    }, [items, query, selectedSource])


    return (
        <Container sx={{ my: 3 }}>
            <Box sx={{ display: 'grid', gap: 2 }}>
                <SearchBar query={query} onChange={setQuery} />
                <FilterBar sources={sources} selectedSource={selectedSource} onSourceChange={setSelectedSource} />
            </Box>


            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 6 }}><CircularProgress /></Box>
            )}
            {error && <Alert severity="error">{error}</Alert>}
            {!loading && filtered.length === 0 && <Typography sx={{ mt: 4 }}>{t('noResults')}</Typography>}


            {/* CSS Grid statt MUI Grid */}
            <Box
                sx={{
                    mt: 1,
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                    gap: 2,
                }}
            >
                {filtered.map(item => (
                    <Box key={item.url}>
                        <NewsCard item={item} />
                    </Box>
                ))}
            </Box>


            <ScrollToTopFab />
        </Container>
    )
}