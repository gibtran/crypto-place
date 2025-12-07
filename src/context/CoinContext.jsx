import { useEffect, useState } from "react";
import { createContext } from "react";

export const CoinContext = createContext();

const CoinContextProvider = (props) => {
    const [allCoin, setAllCoin] = useState([])
    const [currency, setCurrency] = useState({
        name: 'usd',
        symbol:"$"
    })

    const fetchAllCoin = async () => {
        const options = {method: 'GET', headers: {'x-cg-demo-api-key': 'CG-NVghX9doAPKt1o4UTvPdaD14'}};

        fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}&ids=bitcoin&names=Bitcoin&symbols=btc&category=layer-1&price_change_percentage=1h`, options)
        .then(res => res.json())
        .then(res => setAllCoin(res))
        .catch(err => console.error(err));
    }
    useEffect(() => {
        fetchAllCoin()
    },[currency])

    const contextValue = {
        allCoin, currency, setCurrency
    }
    return(
        <CoinContext.Provider value={contextValue}>
            {props.children}
        </CoinContext.Provider>
    )
}
 
export default CoinContextProvider