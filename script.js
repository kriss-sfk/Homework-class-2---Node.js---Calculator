// Treba da go vcitam modulot so require conversion.js
// zosto conversion.js sodrzi samo funkcii a 
// script.js gi koristi fakticki

const conversion = require("./conversion"); // const conversion 
// kreira promenliva sto treba da se ispecati

//da gi ispecatam funkciite sto sum gi povikala
console.log(conversion);
console.log(conversion.convertMilesToKm(10));
console.log(conversion.convertCtoF(25));
console.log(conversion.lbsToKg(100));
console.log(conversion.ftToM(6));

// Ovde e kalkulatororot da proveram koj operator e vnesen
function calculator(num1, operator, num2) {
  if (operator === "+") {
    return num1 + num2;
  } else if (operator === "-") {
    return num1 - num2;
  } else if (operator === "*") {
    return num1 * num2;
  } else if (operator === "/") {
    return num1 / num2;
  } else if (operator === "%") {
    return num1 % num2;
  } else {
    return "Invalid operator";
  }
}

// pecati rez od kalkul
console.log("\n=== Калкулатор ===");
console.log("10 + 5 =", calculator(10, "+", 5));
console.log("10 - 3 =", calculator(10, "-", 3));
console.log("10 * 2 =", calculator(10, "*", 2));
console.log("10 / 3 =", calculator(10, "/", 3));
console.log("10 % 3 =", calculator(10, "%", 3));
console.log("10 ^ 2 =", calculator(10, "^", 2)); 