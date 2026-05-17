import {getCoinPrice,getCoinMap} from '../utils/api.js'
import {formatUsd,formatBigNumbers,percenColor} from '../utils/format.js'
import chalk from 'chalk'
// index.js is calling the price command and the price command is calling the getCoinPrice function in api.js
export const priceCommand=async(args)=>{
    const ticker = args[0]?.toUpperCase();
    const coinId=getCoinMap()[ticker];

    if(!coinId){
        console.log(`Unknown coin :${ticker}`);
        return;
    }
    const data = await getCoinPrice(coinId);

    const coin = data[coinId];

    console.log(chalk.bold(`\n🪙  ${ticker} / USD\n`))
    console.log(`Price: ${formatUsd(coin.usd)}`);
    console.log(`24h change: ${percenColor(coin.usd_24h_change)}`);
    console.log(`Market Cap: ${formatBigNumbers(coin.usd_market_cap)}`);
}