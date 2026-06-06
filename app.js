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

     case "checkSeat":
     
         Controller.checkSeats(input[3])
        
        break;

         case "buyTicket": Controller.buyTicket(
            input[3],
            input[4],
            input[5],
            input[6],
            input[7]


         )
        
        break;

         case "ticketInfo": Controller.ticketInfo(input[3])
        
        break;
    default:
        break;
}