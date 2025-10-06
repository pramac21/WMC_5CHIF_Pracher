import axios from 'axios'
const apiKey = '09efb81b844caca29393f66faf446940'

export const gnews = axios.create({ baseURL: 'https://gnews.io/api/v4' })

gnews.interceptors.request.use((config) => {
    config.params = { ...(config.params ?? {}), apikey: apiKey }
    return config
})
