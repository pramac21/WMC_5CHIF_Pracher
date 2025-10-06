import { Card, CardActionArea, CardContent, CardMedia, Typography } from '@mui/material'
import type {NewsItem} from '../types/news'


interface Props {
    item: NewsItem
}


export default function NewsCard({ item }: Props) {
    const date = new Date(item.publishedAt)
    return (
        <Card>
            <CardActionArea href={item.url} target="_blank" rel="noopener noreferrer">
                {item.image && (
                    <CardMedia component="img" height={200} image={item.image} alt={item.title} />
                )}
                <CardContent>
                    <Typography gutterBottom variant="h6">{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                        {item.source.name} • {date.toLocaleString()}
                    </Typography>
                    {item.description && (
                        <Typography variant="body1" sx={{ mt: 1 }}>{item.description}</Typography>
                    )}
                </CardContent>
            </CardActionArea>
        </Card>
    )
}