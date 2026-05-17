import chalk from 'chalk'

export const formatUsd=(price)=>{
    return `$${price.toLocaleString('en-US',{
        minimumFractionDigits:2,
        maximumFractionDigits:2
    })}`
}

export const formatBigNumbers=(price)=>{
    // const newPrice;
    if(price>1e9){
        price=(price/1e9).toFixed(2)+'B';
    }else if(price>1e6){
        price=(price/1e6).toFixed(2)+'M';
    }else if(price>1e3){
        price=(price/1e3).toFixed(2)+'K';
    }
    return price.toString();
}

export const percenColor=(change)=>{
    if(change>0){
        return chalk.green(change.toLocaleString());
    }else if(change<0){
        return chalk.red(change.toLocaleString());
    }
}