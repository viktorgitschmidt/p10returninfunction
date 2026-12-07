
/*
console.log(sayManyThings());

let text = sayManyThings();
console.log (text);

function sayManyThings(){
  return numberToDouble * 2;
}



function doubleNumber (numberToDouble){
  console.log(numberToDouble * 2);
}

doubleNumber (2);

function sum (firstNumber, secondNumber){
  return (firstNumber + secondNumber);
}

sum (513, 244);
*/




function average (firstNumber, secondNumber){
 return (firstNumber + secondNumber) / 2;
}

console.log(average (2, 6));



function welcome(firstName, lastName) {
  return "Welcome " + firstName + " " + lastName;
}
console.log (welcome( "Ben Ting"));

function getRandom () {
  return Math.floor ( Math.random() * 3);
}

console.log (getRandom());


function numToAlphabet (numberInput) {
if (numberInput === 0) {
  return "A"
}
else if (numberInput === 1) {
  return "B"
}
else if (numberInput === 2) {
  return "C"
}
}

console.log(numToAlphabet (2));

//

function compareNumbers (firstNumber, secondNumber) {
  if (firstNumber === secondNumber) {
    return "Both numbers are equal";
  }
  else if (firstNumber > secondNumber) {
    return "First number is greater";
  }
  else if (firstNumber < secondNumber) {
    return "Second number is greater";
  }
}

console.log (compareNumbers(2, 2));
console.log(compareNumbers(3, 2));
console.log(compareNumbers(2, 3));
