import {currencies} from "../Data/data.ts";
import {useCryptoStore} from "../store.ts";
import {useState} from "react";
import type {Pair} from "../Types";
import ErrorMessage from "./ErrorMessage.tsx";
export default function Form() {
    const [paires, setPaires] = useState<Pair>({
         currency: '',
        cryptoCurrency: '',
    })
    const CryptoCurrencies= useCryptoStore((state) => state.Cryptocurrencies )
    const FetchData= useCryptoStore((state) => state.fetchData )

    const [error, setError] = useState<string>('')
    const HandleChange= (e: React.ChangeEvent<HTMLSelectElement>) => {
       setPaires({...paires,
           [e.target.name]: e.target.value})
    }
    const HandleSubmit= (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault()
        if (Object.values(paires).includes('')) {
            setError('Todos los campos son obligatorios')
            return
        }
     setError('')
        FetchData(paires)

    }

    return (
         <form className="form"
         onSubmit={HandleSubmit}>
             {error && <ErrorMessage>{error}</ErrorMessage>}
        <div className="field">
            <label htmlFor="currency">Moneda</label>
            <select
            name="currency"
            id="currency"
            onChange={HandleChange}
            value={paires.currency}>
                <option value=""> Seleccione </option>
                    {currencies.map(Currency => ( <option key={Currency.code} value={Currency.code}>
                    {Currency.name} </option>))}
            </select>
        </div>
        <div className="field">
            <label htmlFor="criptocurrency">Moneda</label>
            <select
                name="cryptoCurrency"
                id="cryptoCurrency"
                onChange={HandleChange}
                value={paires.cryptoCurrency}>
                <option value=""> Seleccione </option>
                {CryptoCurrencies.map(Currency => (
                    <option key={Currency.NAME}
                            value={Currency.SYMBOL}>{Currency.NAME}</option>
                ))}

            </select>
        </div>
             <input type="submit" value="Cotizar" />
       </form>
    )
}