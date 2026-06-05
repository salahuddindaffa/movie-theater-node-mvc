const { theaterList, customerList } = require("../controllers/controller");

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
    console.table(theaters);
  }
  static showCustomerList(customers){}

  static showChseckSeats(){}

  static showBuyTicket(){}

  static showTicketInfo(){}

  // Tambahkan sendiri method yang kamu butuhkan
}

module.exports = View