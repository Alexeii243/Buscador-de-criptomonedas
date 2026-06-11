import Form from "./Components/form.tsx";
import {useCryptoStore} from "./store.ts";
import {useEffect} from "react";
import CryptoDisplay from "./Components/CryptoDisplay.tsx";
function App() {
const fetchCryptos = useCryptoStore((state) => state.fetchCryptos )
    useEffect(() => {
         fetchCryptos()
    },[fetchCryptos])

  return (
    <>
     <div className="container">
       <h1 className="app-title">Cotizador de <span> Criptomonedas </span></h1>
       <div className="content">
         <Form/>
         <CryptoDisplay/>
       </div>
     </div>
    </>
  )
}

export default App
