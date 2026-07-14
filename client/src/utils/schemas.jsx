import { z } from 'zod'

export const campingSchema = z.object({
    title: z.string().min(2,'Title be more than 2 charactor'),
    price: z.coerce.number(),
    description: z.string().max(1000,'Description must be less than 1000 charactor'),
    category: z.string(),
    lat: z.coerce.number(),
    lng: z.coerce.number(),
    image: z.any()
})

export const profileSchema = z.object({
    firstname: z.string()
    .min(2,'Title be more than 2 charactor')
    .max(30,'first must be than 30 charactor'),
    lastname: z.string()
    .min(2,'Title be more than 2 charactor')
    .max(30,'first must be than 30 charactor'),
    
})