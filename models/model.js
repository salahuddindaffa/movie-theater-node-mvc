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
      return  Customer.createCustomer(
        customer.id,
        customer.name,
        customer.gender,
        customer.ticket
      )
    })
    return customers

  }
  static async checkSeats(idTheater){
   let theaters = await Model.readTheater()
    let customers = await Model.readCustomer()
    const theater = theaters.find(theater =>{
      return theater.id === Number(idTheater)

    })
        if(!theater){
          return undefined
        }

      customers.forEach(customer =>{
        if(customer.ticket.theaterName === theater.name){
          theater.customers.push(customer)
        }
        

      })
      return theater

  }

   

  // PART 2
  static async save(data, pathFile){ 
    // note jika ingin diganti atau mau menambahkan method boleh untuk method save ini
    // yang digunakan untuk writeFile
    await fs.promises.writeFile(pathFile,JSON.stringify(data,null,2))
  }
  static async addCustomer(idTheater,inputName,inputGender,inputSeatNumber,inputTicketType){ // buyTicket
    console.log("ADD CUSTOMER JALAN");
    const theater = await Model.checkSeats(idTheater)

     if(!theater){
      console.log("SEBELUM THROW");
      throw Error ("Theater not found, please check your input")
    }
    
   
    let customers = await Model.readCustomer()
    const bookedSeat = customers.find(customer=>{
      return customer.ticket.theaterName === theater.name && customer.ticket.seatNumber === inputSeatNumber
    })
    console.log("BOOKED =", bookedSeat)

  
    if(bookedSeat){
      console.log("masuk if booked");
      throw new Error("Seat already been booked, please choose another seat")
    }
     const nextID = customers[customers.length - 1].id +1

     const newCustomer = Customer.createCustomer(
      nextID,
      inputName,
      inputGender,      
      {
        theaterName: theater.name,
        type: inputTicketType,
        movie: theater.movie,
        seatNumber: inputSeatNumber
      }
     )
     customers.push(newCustomer)

     await Model.save(customers, "./data/customers.json")

     return newCustomer
    

  }
  static async findCustomer(idCustomer){ // ticketInfo
    const customers = await Model.readCustomer()
    const customer = customers.find(customer=>{
      return customer.id === +idCustomer
    })
    if(!customer){
      throw Error("customer not found, please check your input")
    }else{
      return customer
      // (`This ${customer.ticket} ticket are booked for ${customer.name} to watch ${customer.movie} with seat number ${customer.seatNumber}`)
      
    }
  }
}

module.exports = Model
