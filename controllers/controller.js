const { Theater ,Customer} = require('../models/class')
const Model = require('../models/model')
const View = require('../views/view')

// Tambahkan parameter sesuai kebutuhanmu

class Controller {
  // PART 1
  static help(){
    View.showCommandList()
  }
  static async theaterList(){

    const theaters = await Model.readTheater()
    
    View.showTheaterList(theaters)

  }
  
  static async customerList(){
    
    const customers = await Model.readCustomer()
    View.showCustomerList(customers)
  }
  static async checkSeats(idTheater){
    console.log("masuk cntrlr",idTheater);
    const theater = await Model.checkSeats(idTheater)
    console.log("hasil model",theater );
    View.showCheckSeats(theater)
  }

  // PART 2
  static async buyTicket(   

    idTheater,
    name,
    gender,
    seatNumber,
    ticketType){
     
    
      try{

        const customer = await Model.addCustomer(
            idTheater,
            name,
            gender,
            seatNumber,
            ticketType
        )
        console.log("sudh mdl");
        View.showBuyTicket(customer)
      }catch(err){
        console.log("masuk catch");
        console.log(err);
      }

  }
  static async ticketInfo(idCustomer){
    try{
    const customer = await Model.findCustomer(idCustomer)
    View.showTicketInfo(customer)}
    catch(err){
      console.log(err.message);
    }
  }
}

module.exports = Controller
