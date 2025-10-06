import {Fab, SvgIcon, Zoom} from '@mui/material'
import { useScrollToTop } from '../hooks/useScrollToTops.ts'
import {useLanguage} from "../contexts/LanguageContext.tsx";

export default function ScrollToTopFab() {
    const { visible, scrollToTop } = useScrollToTop(300)
    const { t } = useLanguage()
    return (
        <Zoom in={visible}>
            <Fab
                color="primary"
                onClick={scrollToTop}
                aria-label={t('scrollTop')}
                sx={{ position: 'fixed', bottom: 24, right: 24 }}
            >
                <SvgIcon />
            </Fab>
        </Zoom>
    )
}