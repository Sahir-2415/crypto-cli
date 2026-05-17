import asciichart from 'asciichart';
import chalk from 'chalk';
import {getCoinHistory,getCoinMap} from '../utils/api.js'

export const historyCommand=async(args)=>{
    const ticker=args[0].toUpperCase();
    const days=args[1] || 7;
    const coinId=getCoinMap()[ticker]

    if(!coinId){
        console.log(`Unknown Coin ${ticker}`);
        return;
    }
    //data.prices is of format [timestamp,price] and we need price
    const data = await getCoinHistory(coinId,days);

    const prices= data.prices.map(item=>item[1]); //so we used map here

    console.log(chalk.bold(`\n📈 ${ticker} price chart — last ${days} days\n`))
    console.log(asciichart.plot(prices.slice(-90),{height:15}));
    console.log(`\nHigh: $${Math.max(...prices).toFixed(2)}`);
    console.log(`\nMin: $${Math.min(...prices).toFixed(2)}`);
}