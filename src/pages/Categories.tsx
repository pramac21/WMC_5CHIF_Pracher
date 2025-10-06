import { Box, Container } from '@mui/material'
import CategoryCard from '../components/CategoryCard.tsx'
import { useState } from 'react'
import NewsCard from "../components/NewsCard.tsx"
import { useNewsData } from "../hooks/useNewsData.ts"
import {useLanguage} from "../contexts/LanguageContext.tsx"
import type {Topic} from '../types/news'



export default function Categories() {
    const { lang } = useLanguage()
    const [params, setParams] = useState<{ topic: Topic; max: number }>({ topic: 'nation', max: 5 })
    const { items } = useNewsData({ topic: params.topic, max: params.max, lang })


    return (
        <Container sx={{ my: 3 }}>
            <Box sx={{ display: 'grid', gap: 2 }}>
                <CategoryCard topic={params.topic} max={params.max} onChange={setParams} />
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                        gap: 2,
                    }}
                >
                    {items.map(item => (
                        <Box key={item.url}>
                            <NewsCard item={item} />
                        </Box>
                    ))}
                </Box>
            </Box>
        </Container>
    )
}