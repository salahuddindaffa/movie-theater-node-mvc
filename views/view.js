// const { theaterList, customerList } = require("../controllers/controller");

// const { checkSeat } = require("../models/model");

class View {
  static showCommandList(){
    console.log();
    console.log("help");
    console.log("theaterList");
    console.log("customerList");
    console.log("checkSeat <id_theater");
    console.log("buyTicket <id_theater> <nama_penonton> <gender_penonton> <seat_number> <tipe_ticket");
    console.log("ticketInfo <id_penonton");

  }
  static showTheaterList(theaters){
    const result = theaters.map(theater =>{
      return{
        "Theater ID": theater.id,
        "Theater Name": theater.name,
        "Movie": theater.movie
      }
    })
    console.table(result);
  }
  static showCustomerList(customers){
    const result = customers.map(customer=>{
      return {
        "ID":customer.id,
        "Name":customer.name,
        "Gender":customer.gender,
        "Theater Name":customer.ticket.theaterName
      }
    }
    )
    console.table(result);
  }

  static showCheckSeats(theater){
    console.log("masuk view");
    console.log(theater);
  }

  static showBuyTicket(customer){
    console.log(`Success buy ticket for seat ${customer.ticket.seatNumber} for ${customer.ticket.theaterName} to watch ${customer.ticket.movie}`);
  }

  static showTicketInfo(customer){

    console.log(`This ${customer.ticket.type} ticket are booked for ${customer.name} to watch ${customer.ticket.movie} with seat number ${customer.ticket.seatNumber}`);
  }

  // Tambahkan sendiri method yang kamu butuhkan
}

module.exports = View