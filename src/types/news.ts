export interface GNewsSource {
    name: string
    url: string
}


export interface NewsItem {
    title: string
    description: string
    content: string
    url: string
    image: string | null
    publishedAt: string
    source: GNewsSource
}


export type Topic = 'breaking-news' | 'world' | 'nation' | 'business' | 'technology' | 'entertainment' | 'sports' | 'science' | 'health';