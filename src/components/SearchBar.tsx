import type { ChangeEvent } from 'react'
import { InputAdornment, TextField } from '@mui/material'
import {useLanguage} from "../contexts/LanguageContext.tsx";


interface Props {
    query: string
    onChange: (v: string) => void
}


export default function SearchBar({ query, onChange }: Props) {
    const { t } = useLanguage()
    const handle = (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)
    return (
        <TextField
            value={query}
            onChange={handle}
            fullWidth
            placeholder={t('search') + '...'}
            InputProps={{ startAdornment: (<InputAdornment position="start">Search</InputAdornment>) }}
        />
    )
}