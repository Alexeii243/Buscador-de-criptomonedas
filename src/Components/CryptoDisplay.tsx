import {useCryptoStore} from "../store.ts";
import {useMemo} from "react";
import Spinner from "./Spinner/Spinner.tsx";


export default function CryptoDisplay() {
    const result= useCryptoStore((state) => state.result )
    const loading= useCryptoStore((state) => state.loading )
    const hasResult= useMemo(()=> !Object.values(result).includes(''),[result])
    return (
        <div className="result-display">
            {loading? <Spinner/> : hasResult && (
                <>
                <h2>Resultado</h2>
                <div className="result">
                    <img src={result.LOGO_URL} />
                    <p>El precio es de: {''}
                        <span>{result.PRICE_CONVERSION_VALUE}</span></p>
                </div>
                </>
            )}
        </div>
    )
}
