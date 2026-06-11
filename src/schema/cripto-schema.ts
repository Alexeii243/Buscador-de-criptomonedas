import {z} from 'zod'

export const CurrencySchema = z.object({
    code: z.string(),
    name: z.string(),
})

export const CryptoCurrencySchema =z.array(z.object({
    NAME: z.string(),
    SYMBOL: z.string(),
}))

export const CryptoPriceSchema =z.array(z.object({
    PRICE_CONVERSION_VALUE: z.number().optional(),
    LOGO_URL: z.string(),
    SYMBOL: z.string(),

}))

export const PairSchema = z.object({
    currency: z.string(),
    cryptoCurrency: z.string()})



