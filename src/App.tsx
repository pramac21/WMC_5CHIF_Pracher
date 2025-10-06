import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes'
import { LanguageProvider } from '../src/contexts/LanguageContext.tsx'


const theme = createTheme({
    palette: { mode: 'light' }
})

export default function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <LanguageProvider>
                <RouterProvider router={router} />
            </LanguageProvider>
        </ThemeProvider>
    )
}
