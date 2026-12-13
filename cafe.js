//Cafe order program
console.log ("Corner Cafe"+ " is open. ");

const cafeName = "Corner Cafe";
const customer = "Nino";
const drink = "Latte";
let cupCount = 1;
let total = 6 ;
let isPaid = false;
console.log ( `Customer: ${customer}` );
console.log ( `Order: ${cupCount}x ${drink}` );
console.log (`Total: ${total} GEL`);
console.log (`Paid: ${isPaid}`);
console.log(typeof customer);
console.log(typeof cupCount);
console.log(typeof isPaid);
const orderLine = `Order: ${cupCount} x ${drink}`;
// Update order after payment
cupCount = cupCount + 1;
total = total + 6;
isPaid = true;
console.log("--- after changes ---");
console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${total} GEL`);
console.log(`Paid: ${isPaid}`); 
console.log(`
${cafeName}
--------------------
Customer: ${customer}
Order: ${cupCount} x ${drink}
Total: ${total} GEL
Paid: ${isPaid}
--------------------
`);
console.log(orderLine);
const phoneNumber = "555123456";
const tableNumber = 4;

console.log(typeof phoneNumber);
console.log(typeof tableNumber);

// Phone number is a string because we do not calculate with it.
// Table number is a number because it represents a numeric value.