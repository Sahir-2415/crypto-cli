Why have we used this structure? 
= In this project , each command has been given its own file for clean seperation

SOME NOTES FOR MYSELF -
process.argv contains command line arguments
process.argv[2] - this gives the actual argument that the person is searching Ex- price,top

If user types - node index.js top 10
command - top
args - 10

We will use Axios - lets your app talk to API's and websites



#!/usr/bin/env node - this line is used in index.js to run it in the windows terminal


"bin":{
    "crypto":"index.js"
  }, // added in the package.json - here crypto is the command line name to run in the terminal

npm link - used to take the project as a globally installed package and a system wide command "crypto" is created