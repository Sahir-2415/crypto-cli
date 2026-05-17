import axios from 'axios';
const BASE_URL = 'https://api.coingecko.com/api/v3';
// get the url of the api key

// export const coinMap={
//     BTC:'bitcoin',
//     ETH:'ethereum',
//     SOL:'solana',
//     BNB:'binancecoin',
//     DOGE:'dogecoin'
// }//just to make it easier 

let coinMap={}

export const loadCoinMap=async ()=>{
    const coins=await getCoinList();

    coins.forEach(coin => {
        coinMap[coin.symbol.toUpperCase()]=coin.id
    });
} 

export const getCoinMap=()=>coinMap

export const getCoinPrice=async (coinId)=>{
    const response = await axios.get(`${BASE_URL}/simple/price`,{
        params:{
            ids:coinId,
            vs_currencies:'usd',
            include_24hr_change:true,
            include_market_cap:true
        }
    })
    return response.data;
}

export const getTopCoins=async(n)=>{
    const response =await axios.get(`${BASE_URL}/coins/markets`,{
        params:{
            per_page:n,
            page:1,
            vs_currency:'usd',
        }
    })
    return response.data
}

export const getCoinHistory=async(coinId,days)=>{
    const response = await axios.get(`${BASE_URL}/coins/${coinId}/market_chart`,{
        params:{
            vs_currency:'usd',
            days:days
        }
    })
    return response.data;
}


export const getCoinList = async()=>{
    const response = await axios.get(`${BASE_URL}/coins/list`);
    return response.data
}