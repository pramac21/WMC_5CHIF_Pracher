import { createBrowserRouter } from 'react-router-dom'
import News from '../src/pages/News.tsx'
import Categories from '../src/pages/Categories.tsx'
import RootLayout from './layouts/RootLayout.tsx'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            { path: '/', element: <News /> },
            { path: '/news', element: <News /> },
            { path: '/categories', element: <Categories /> },
        ]
    }
], { basename })

