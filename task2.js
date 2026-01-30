// task 2

let tenPercentCopoun = "Save10";
let twentyPercentCopoun = "Save20";
let fiftyPercentCopoun = "Save50";
let price = +prompt("Please Enter The Price");
let quantity = +prompt("Please Enter The Quantity");
let subtotal = price * quantity;

if (subtotal >= 1000) {
  document.writeln("<p> Hurrrrrrray you Got Free Shiping 🥳🥳</p>");
} else {
  subtotal += 60;
  document.writeln("<p>Subtotal + Shipping value 60 EGP =" + subtotal + "</p>");
}

let copoun = confirm("do you have a copoun ?");
if (copoun) {
  let voucher = prompt("Please Enter You Copoun");

  if (voucher == "Save10") {
    let discount = (10 / 100) * subtotal;
    subtotal -= discount;
    document.writeln("<p> discount 10% = -" + discount + "</p>");
  } else if (voucher == "Save20") {
    let discount = (20 / 100) * subtotal;
    subtotal -= discount;
    document.writeln("<p> discount 20% = -" + discount + "</p>");
  } else if (voucher == "Save50") {
    let discount = (50 / 100) * subtotal;
    subtotal -= discount;
    document.writeln("<p> discount 50% = -" + discount + "</p>");
  } else {
    alert("Wrong Copoun Code");
  }
}

let vat = (14 / 100) * subtotal;
document.writeln("<p> vat 14%  = +" + vat + "</p>");
subtotal += vat;

document.writeln("<p> subtotal  = " + subtotal + "</p>");
