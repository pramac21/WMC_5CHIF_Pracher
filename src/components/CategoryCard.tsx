import { Box, Card, CardContent, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material'
import type {  SelectChangeEvent  } from '@mui/material'
import type {Topic} from '../types/news'
import {useLanguage} from "../contexts/LanguageContext.tsx";


interface Props {
    topic: Topic
    max: number
    onChange: (p: { topic: Topic; max: number }) => void
}


const topicOptions: { value: Topic; labelDe: string; labelEn: string }[] = [
    { value: 'nation', labelDe: 'Nation', labelEn: 'Nation' },
    { value: 'business', labelDe: 'Wirtschaft', labelEn: 'Business' },
    { value: 'sports', labelDe: 'Sport', labelEn: 'Sports' },
    { value: 'technology', labelDe: 'Technologie', labelEn: 'Technology' },
    { value: 'science', labelDe: 'Wissenschaft', labelEn: 'Science' },
    { value: 'health', labelDe: 'Gesundheit', labelEn: 'Health' },
]


const countOptions = [1, 2, 5, 10]


export default function CategoryCard({ topic, max, onChange }: Props) {
    const { lang, t } = useLanguage()
    const label = (v: Topic) => (lang === 'de' ? topicOptions.find(o => o.value === v)?.labelDe : topicOptions.find(o => o.value === v)?.labelEn) || v


    const handleTopic = (e: SelectChangeEvent) => onChange({ topic: e.target.value as Topic, max })
    const handleMax = (e: SelectChangeEvent) => onChange({ topic, max: Number(e.target.value) })


    return (
        <Card>
            <CardContent>
                <Typography variant="h6" gutterBottom>{t('categories')}</Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <FormControl sx={{ minWidth: 200 }}>
                        <InputLabel id="topic-label">{t('topic')}</InputLabel>
                        <Select labelId="topic-label" label={t('topic')} value={topic} onChange={handleTopic}>
                            {topicOptions.map(o => (
                                <MenuItem key={o.value} value={o.value}>{label(o.value)}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControl sx={{ minWidth: 120 }}>
                        <InputLabel id="amount-label">{t('amount')}</InputLabel>
                        <Select labelId="amount-label" label={t('amount')} value={String(max)} onChange={handleMax}>
                            {countOptions.map(c => (
                                <MenuItem key={c} value={c}>{c}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Box>
            </CardContent>
        </Card>
    )
}