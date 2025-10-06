import { AppBar, Box, Button, IconButton, Toolbar, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import {useLanguage} from "../contexts/LanguageContext.tsx";



export default function Header() {
    const { t, toggle } = useLanguage()
    const location = useLocation()


    return (
        <AppBar position="sticky" color="primary">
            <Toolbar>
                <IconButton size="large" edge="start" color="inherit" sx={{ mr: 2 }}>
                    <MenuIcon />
                </IconButton>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>News Reader</Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                        component={RouterLink}
                        to="/news"
                        color={location.pathname === '/news' ? 'secondary' : 'inherit'}
                    >
                        {t('news')}
                    </Button>
                    <Button
                        component={RouterLink}
                        to="/categories"
                        color={location.pathname === '/categories' ? 'secondary' : 'inherit'}
                    >
                        {t('categories')}
                    </Button>
                    <IconButton color="inherit" onClick={toggle} title={t('language')}>
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    )
}