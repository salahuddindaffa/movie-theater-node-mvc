const Controller = require('./controllers/controller.js')
const input = process.argv
const command = input[2]

// const Model = require("./models/model")

// async function main (){
//     const result = await Model.checkSeat(1)
//         console.log(result);
    
// }
// main()
// Good luck and happy coding ...

switch (command) {
     case undefined:
     case "help": Controller.help()
        
        break;

     case "theaterList": Controller.theaterList()
        
        break;

     case "customerList": Controller.customerList()
        
        break;

     case "checkSeat": Controller.checkSeats(input[3])
        
        break;

         case "buyTicket": Controller.buyTicket()
        
        break;

         case "ticketInfo": Controller.ticketInfo()
        
        break;
    default:
        break;
}