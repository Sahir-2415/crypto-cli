#!/usr/bin/env node
// used to take it up to the terminal

import {priceCommand} from './commands/price.js'
import {topCommand} from './commands/top.js'
import {historyCommand} from './commands/history.js'
import {loadCoinMap} from './utils/api.js'

const [command,...argv]=process.argv.slice(2); // for removing the file and the file path from argv

await loadCoinMap();
switch(command){
    case 'price':
        priceCommand(argv);
        // call price command function from price.js
        break;
    case 'top':
        topCommand(argv);
        // call top command function from top.js
        break;
    case 'history':
        historyCommand(argv);
        // call history command function from history.js
        break;
    default:
        console.log('Unknown Command');
}
