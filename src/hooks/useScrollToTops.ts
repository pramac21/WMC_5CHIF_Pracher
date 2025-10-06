import { useEffect, useState } from 'react'


export function useScrollToTop(threshold = 300) {
    const [visible, setVisible] = useState(false)


    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY || document.documentElement.scrollTop
            setVisible(y > threshold)
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [threshold])


    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }


    return { visible, scrollToTop }
}