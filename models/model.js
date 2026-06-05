// const .... = require("./class.js")
const fs = require("fs")
const { Theater, Customer, Ticket } = require("./class")

// Tambahkan parameter sesuai kebutuhanmu

class Model {
  // PART 1
  static async readTheater(){
    let theaters = await fs.promises.readFile("./data/theaters.json", "utf8")
    theaters = JSON.parse(theaters)
    theaters = Theater.createBulkTheater(theaters)

    return theaters

  }
  static async readCustomer(){
    let customers = await fs.promises.readFile("./data/customers.json", "utf8")
    customers = JSON.parse(customers)
    customers = customers.map(customer =>{
      return new Customer.createCustomer(
        customer.id,
        customer.name,
        customer.gender,
        customer.ticket
      )
    })
    return customers

  }
  static async checkSeat(idTheater){
   let theaters = await Model.readTheater()
    let customers = await Model.readCustomer()
    const theater = theaters.find(theater =>{
      return theater.id === Number(idTheater)

    })


      customers.forEach(customer =>{
        if(customer.ticket.theaterName === theater.name){
          theater.customers.push(customer)
        }
        

      })
      return theater

  }

   

  // PART 2
  static save(data, pathFile){ 
    // note jika ingin diganti atau mau menambahkan method boleh untuk method save ini
    // yang digunakan untuk writeFile
  }
  static addCustomer(){ // buyTicket

  }
  static findCustomer(){ // ticketInfo

  }
}

module.exports = Model
