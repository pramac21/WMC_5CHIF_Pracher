import { Box, Chip, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material'
import type {  SelectChangeEvent  } from '@mui/material'



interface Props {
    sources: string[]
    selectedSource: string | 'all'
    onSourceChange: (source: string | 'all') => void
}


export default function FilterBar({ sources, selectedSource, onSourceChange }: Props) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', my: 2 }}>
            <Typography variant="subtitle2">Quelle</Typography>
            <FormControl size="small" sx={{ minWidth: 220 }}>
                <InputLabel id="source-label">Quelle</InputLabel>
                <Select labelId="source-label" label="Quelle" value={selectedSource} onChange={(e: SelectChangeEvent) => onSourceChange(e.target.value as any)}>
                    <MenuItem value="all">Alle</MenuItem>
                    {sources.map(s => (
                        <MenuItem key={s} value={s}>{s}</MenuItem>
                    ))}
                </Select>
            </FormControl>
            {selectedSource !== 'all' && <Chip label={selectedSource} onDelete={() => onSourceChange('all')} />}
        </Box>
    )
}