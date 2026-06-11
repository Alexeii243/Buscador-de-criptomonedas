import axios from "axios";
import {CryptoCurrencySchema, CryptoPriceSchema} from "../schema/cripto-schema.ts";
import type {Pair} from "../Types";
const Keyid=import.meta.env.VITE_API_KEY

export async function getCryptos() {
    const url = `https://data-api.coindesk.com/asset/v1/top/list?page=1&page_size=20&sort_by=CIRCULATING_MKT_CAP_USD&sort_direction=DESC&groups=ID,BASIC,SUPPLY,PRICE,MKT_CAP,VOLUME,CHANGE,TOPLIST_RANK&toplist_quote_asset=USD&api_key=${Keyid}`
    const {data: {Data: {LIST}}}  = await axios.get(url)
    const result = CryptoCurrencySchema.safeParse(LIST)
    if(result.success) {
        return result.data
    }

}


export async function fetchCurrentCryptoPrice(paires: Pair) {
    const url = `https://data-api.coindesk.com/asset/v1/top/list?page=1&page_size=20&sort_by=CIRCULATING_MKT_CAP_USD&sort_direction=DESC&groups=ID,BASIC,SUPPLY,PRICE,MKT_CAP,VOLUME,CHANGE,TOPLIST_RANK&toplist_quote_asset=${paires.currency}&api_key=${Keyid}`
    const {data: {Data: {LIST}}}  = await axios.get(url)
    const result = CryptoPriceSchema.safeParse(LIST)
    if(result.success) {
        const selectedCrypto = result.data.find(
            (crypto) => crypto.SYMBOL === paires.cryptoCurrency
        )
      return selectedCrypto
    }

}