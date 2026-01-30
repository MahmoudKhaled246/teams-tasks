// task3

let consumption = +prompt("Please Enter Your Consumption");
document.writeln("<p> Consumption  = " + consumption + "</p>");

let eCost = 0;

if (consumption <= 100) {
  eCost = consumption * 0.75;
} else {
  let rest = consumption - 100;
  eCost = 100 * 0.75 + rest * 1.2;
}

let service = confirm("do you want to pay service fee ?");
if (service) {
  eCost += 5;
  document.writeln("<p> a Services fee 5 EGP Has been added</p>");
}

let vat = (14 / 100) * eCost;
document.writeln("<p> vat 14%  = +" + vat + "</p>");
eCost += vat;

document.writeln("<p> Electricity Cost  = " + eCost + "</p>");
