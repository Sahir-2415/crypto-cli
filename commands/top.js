import { getTopCoins} from "../utils/api.js";
import {percenColor} from '../utils/format.js'
import Table from 'cli-table3';
import chalk from 'chalk' // to color terminal text

export const topCommand=async(args)=>{
    const number=parseInt(args[0])||10
    
    const table = new Table({
        head:['Rank','Name','Symbol','Price(USD)','24h Change','Market Cap']
    })

    const coins= await getTopCoins(number); //get top crypto data from API
    coins.forEach(coin=>{ // run once per coin
        const change = coin.price_change_percentage_24h;
        // const coloredChange=
        //     change>0?chalk.green(`${change.toFixed(2)}%`) : chalk.red(`${change.toFixed(2)}%`);

        const coloredChange=percenColor(change);

        const marketCap=(coin.market_cap/1e9).toFixed(2)+'B';

        table.push([
            coin.market_cap_rank,
            coin.name,
            coin.symbol.toUpperCase(),
            `$${coin.current_price}`,
            coloredChange,
            marketCap
        ])
    })
    console.log(table.toString());
}