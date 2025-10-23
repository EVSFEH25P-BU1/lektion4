import { question } from "readline-sync";

function runCalculator() {
  const firstNumberString = question("Skriv in ett nummer: ");
  const secondNumberString = question("Skriv in ett nummer till: ");

  const firstNumber = Number.parseFloat(firstNumberString);
  const secondNumber = Number.parseFloat(secondNumberString);

  // NaN = Not a Number
  if (Number.isNaN(firstNumber)) {
    console.log("Det första numret måste vara ett nummer!");
    return;
  }

  if (Number.isNaN(secondNumber)) {
    console.log("Det andra numret måste vara ett nummer!");
    return;
  }

  const sum = firstNumber + secondNumber;
  console.log("Sum:", sum);
}

function alternativeRunCalculator() {
  let firstNumber;
  let secondNumber;
  try {
    firstNumber = getUserNumber();
    secondNumber = getUserNumber();
  } catch (err) {
    console.log(err.message);
    return;
  }

  const sum = firstNumber + secondNumber;
  console.log("Sum:", sum);
}

alternativeRunCalculator();

function getUserNumber() {
  const numberString = question("Skriv in ett nummer: ");

  const number = Number.parseFloat(numberString);

  // NaN = Not a Number
  if (Number.isNaN(number)) {
    throw new Error("Du måste skriva in ett nummer!");
  }
}
