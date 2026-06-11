import {create} from "zustand/react";
import type {CryptoCurrency, CryptoPrice, Pair} from "./Types";
import {devtools} from "zustand/middleware";
import {getCryptos, fetchCurrentCryptoPrice} from "./Services/CryptoServices";
type CryptoStore = {
    Cryptocurrencies: CryptoCurrency,
    fetchCryptos: () => Promise<void>,
    fetchData: (paires: Pair) => Promise<void>,
    result: CryptoPrice,
    loading: boolean,
}
export const useCryptoStore = create<CryptoStore>()(devtools((set) => ({
    Cryptocurrencies: [],
    result: {
        PRICE_CONVERSION_VALUE: 0,
        LOGO_URL: '',
        SYMBOL: '',
    },
    loading: false,
    fetchCryptos: async () => {
  const Cryptocurrencies= await getCryptos()
       set (()=>({
           Cryptocurrencies
       }))
    },
    fetchData: async (paires) => {
        set(()=>({loading: true
        }))
       const selectedCrypto = await fetchCurrentCryptoPrice(paires)

        set(()=>({
            result: selectedCrypto,
            loading: false
        }))
    },

})))