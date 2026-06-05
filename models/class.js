// Create all class for instantiate here

// Hal yang perlu di pertimbangkan setelah membuat class sesuai requirement :
// - Composition & Aggregation
// - Factory Method


class Theater{
    constructor(id,name,movie,customer =[]){
        this.id = id;
        this.name = name;
        this.movie = movie;
        this.customers = customer

    }

    static createTheater(id,name,movie){
        return new Theater(id,name,movie)
    }

    static createBulkTheater(theaters){
        return theaters.map(theater =>{
            return Theater.createTheater(
                theater.id, 
                theater.name,
                theater.movie
            )
        })
    }
}

class Customer{
    constructor(id,name,gender,ticket){
        this.id = id,
        this.name = name,
        this.gender = gender,
       

           this.ticket = Ticket.createTicket(
               ticket.theaterName,
                ticket.type,
                ticket.movie,
                ticket.seatNumber
            )

    }

    static createCustomer(id,name,gender,ticket){
        // return new Customer(id,name,gender,ticket)
        customers = customer.map(customer =>{
            return new Customer(
                ticket.theaterName,
                ticket.type,
                ticket.movie,
                ticket.seatNumber
            )
        })
    }
    static createBulkCustomer(customers){
        return customers.map(customer =>{

         
            return Customer.createCustomer(
            customer.id,
            customer.name,
            customer.gender,
            ticket
           
            
            )
        })
    }
}
class Ticket {
    #seatNumber
    constructor(theaterName,type,movie,seatNumber){
        this.theaterName = theaterName;
        this.type = type;
        this.movie = movie;
        this.#seatNumber = seatNumber
    }

    get seatNumber(){
        return this.#seatNumber
    }
    set seatNumber(value){
        this.#seatNumber = value
    }

    toJSON(){
        return{
            theaterName: this.theaterName,
            type: this.type,
            movie: this.movie,
            seatNumber: this.#seatNumber
        }
    }

    static createTicket (theaterName,type,movie,seatNumber){
        if(type === "Regular"){
            return new Reguler (theaterName,movie,seatNumber)
        }
         if(type === "IMAX"){
            return new Imax (theaterName,movie,seatNumber)
        }
         if(type === "Premiere"){
            return new Premier (theaterName,movie,seatNumber)
        }
        return new Ticket(theaterName,type,movie,seatNumber)
    }
    
}
class Reguler extends Ticket{
    constructor(theaterName,movie,seatNumber){
        super(theaterName,"Regular",movie,seatNumber)

        
    }
}

class Imax extends Ticket{
    constructor(theaterName,movie,seatNumber){
        super(theaterName,"IMAX",movie,seatNumber)

        
    }
}

class Premier extends Ticket{
    constructor(theaterName,movie,seatNumber){
        super(theaterName,"Premiere",movie,seatNumber)

        
    }
}


module.exports = {
  Theater,
  Customer,
  Ticket
}

// console.log("class jalan");


