// task 1

let monthly = 350;
let discount = 0;
let months = +prompt("Please Enter The number of months you want :");
let memberShip = months * monthly;

if (months >= 12) {
  discount = (15 / 100) * memberShip;
  document.writeln(
    "<p> member Ship  " + months + " months * 350 EGP =" + memberShip + "</p>",
  );
  document.writeln("<p> discount 12+ = -" + discount + "</p>");
  memberShip -= discount;
} else if (months >= 6) {
  discount = (10 / 100) * memberShip;
  document.writeln(
    "<p> member Ship  " + months + " months * 350 EGP =" + memberShip + "</p>",
  );
  document.writeln("<p> discount 6+ = -" + discount + "</p>");
  memberShip -= discount;
} else {
  document.writeln(
    "<p> member Ship  " + months + " months * 350 EGP =" + memberShip + "</p>",
  );
}

let coach = confirm("do you want personal training ?");
if (coach) {
  memberShip += 200;
  document.writeln("<p> personal training +200 = " + memberShip + "</p>");
}

let vat = (14 / 100) * memberShip;
document.writeln("<p> vat 14%  = +" + vat + "</p>");
memberShip += vat;

document.writeln("<p> member ship  = " + memberShip + "</p>");
