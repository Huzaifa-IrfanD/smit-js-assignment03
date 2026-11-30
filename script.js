// chapter 6 to 9
// Q1
var a = 10;
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write("..........................<br><br>");

document.write("The value of ++a is: " + ++a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + a++ + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + --a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + a-- + "<br>");
document.write("Now the value of a is: " + a + "<br>");

// Q2
var a = 2,
  b = 1;
document.write("Initial: a = " + a + ", b = " + b + "<br><br>");

var t1 = --a;
document.write("--a = " + t1 + " | a = " + a + ", b = " + b + "<br>");

var t2 = --b;
document.write("--b = " + t2 + " | a = " + a + ", b = " + b + "<br>");

var t3 = ++b;
document.write("++b = " + t3 + " | a = " + a + ", b = " + b + "<br>");

var t4 = b--;
document.write("b-- = " + t4 + " | a = " + a + ", b = " + b + "<br><br>");

var result = t1 - t2 + t3 + t4;
document.write(
  "result = " + t1 + " - " + t2 + " + " + t3 + " + " + t4 + " = " + result,
);

document.write("<br>" + "a = " + a + "b = " + b);

// Q3
var userName = prompt(" What is your name? ");
var greeting = " Hello ";
alert(greeting + userName);

// Q4 Empty
//

// Q5
var userNumber = +prompt("Enter a number");

if (userNumber == "") {
  userNumber = 5;
}

for (var i = 0; i <= 10; i++) {
  document.write(userNumber + " x " + i + " = " + userNumber * i + "<br>");
}

// Q6
var subject1 = prompt("Enter first subject name");
var subject2 = prompt("Enter second subject name");
var subject3 = prompt("Enter third subject name");

var totalMarks = 100;

var marks1 = Number(prompt("Enter first subject marks"));
var marks2 = Number(prompt("Enter second subject marks"));
var marks3 = Number(prompt("Enter third subject marks"));

var obtainedTotal = marks1 + marks2 + marks3;
var grandTotal = totalMarks * 3;
var percentage = (obtainedTotal / grandTotal) * 100;
document.write(`
<h2>Marksheet</h2>

<table border="1">

<tr>
<th>Subject</th>
<th>Total Marks</th>
<th>Obtained Marks</th>
<th>Percentage</th>
</tr>

<tr>
<td>${subject1}</td>
<td>100</td>
<td>${marks1}</td>
<td>${(marks1 / 100) * 100}%</td>
</tr>

<tr>
<td>${subject2}</td>
<td>100</td>
<td>${marks2}</td>
<td>${(marks2 / 100) * 100}%</td>
</tr>

<tr>
<td>${subject3}</td>
<td>100</td>
<td>${marks3}</td>
<td>${(marks3 / 100) * 100}%</td>
</tr>

<tr>
<th>Total</th>
<th>${grandTotal}</th>
<th>${obtainedTotal}</th>
<th>${percentage}%</th>
</tr>

</table>
`);

// chapter 9 to 11
// Q1
var city = prompt("Enter your city name:");

if (city === "Karachi") {
  document.write("Welcome to city of lights");
} else {
  document.write("error");
}

// Q2
var gender = prompt("Enter your gender:");

if (gender === "male") {
  document.write("Good Morning Sir.");
} else if (gender === "female") {
  document.write("Good Morning Ma'am.");
} else {
  document.write("Invalid gender");
}

// Q3
var color = prompt("Enter traffic signal color:");

if (color === "red") {
  document.write("Must Stop");
} else if (color === "yellow") {
  document.write("Ready to move");
} else if (color === "green") {
  document.write("Move now");
} else {
  document.write("Invalid color");
}

// Q4
var fuel = +prompt("Enter remaining fuel in your car (in litres):");

if (fuel < 0.25) {
  alert("Please refill the fuel in your car");
} else {
  alert("error");
}
// Q5
var a = 4;

if (++a === 5) {
  alert("given condition for variable a is true");
}
var b = 82;

if (b++ === 83) {
  alert("given condition for variable b is true");
}
var c = 12;

if (c++ === 13) {
  alert("condition 1 is true");
}

if (c === 13) {
  alert("condition 2 is true");
}

if (++c < 14) {
  alert("condition 3 is true");
}

if (c === 14) {
  alert("condition 4 is true");
}

var materialCost = 20000;
var laborCost = 2000;

var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
  alert("The cost equals");
} else {
  alert("error");
}

if (true) {
  alert("True");
}

if (false) {
  alert("False");
}
if ("car" < "cat") {
  alert("car is smaller than cat");
}
// Q6

var totalMarks = 300;

var subject1 = +prompt("Enter marks of Subject 1:");
var subject2 = +prompt("Enter marks of Subject 2:");
var subject3 = +prompt("Enter marks of Subject 3:");

var obtainedMarks = subject1 + subject2 + subject3;

var percentage = (obtainedMarks / totalMarks) * 100;

var grade;
var remarks;

if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (percentage >= 70) {
  grade = "A";
  remarks = "Good";
} else if (percentage >= 60) {
  grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}

document.write("<h1>Marks Sheet</h1>");
document.write("<h2>Total marks: " + totalMarks + "</h2>");
document.write("<h2>Marks obtained: " + obtainedMarks + "</h2>");
document.write("<h2>Percentage: " + percentage + "%</h2>");
document.write("<h2>Grade: " + grade + "</h2>");
document.write("<h2>Remarks: " + remarks + "</h2>");

// Q7
var secretNumber = 7;

var guessNumber = Number(prompt("Guess the secret number (1 to 10):"));

if (guessNumber === secretNumber) {
  alert("Bingo! Correct answer");
} else if (guessNumber + 1 === secretNumber) {
  alert("Close enough to the correct answer");
} else {
  alert("Wrong answer");
}

// 8
var num = +prompt("Enter a number:");

if (num % 3 === 0) {
  alert("Number is divisible by 3");
} else {
  alert("Number is not divisible by 3");
}

// Q9
var num = Number(prompt("Enter a number:"));

if (num % 2 === 0) {
  alert("Even Number");
} else {
  alert("Odd Number");
}

// Q10
var temperature = Number(prompt("Enter temperature:"));

if (temperature > 40) {
  alert("It is too hot outside.");
} else if (temperature > 30) {
  alert("The Weather today is Normal.");
} else if (temperature > 20) {
  alert("Today's Weather is cool.");
} else if (temperature > 10) {
  alert("OMG! Today's weather is so Cool.");
} else {
  alert("Temperature is 10 or below.");
}

// 11
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));

var operator = prompt("Enter operator (+, -, *, /, %):");

if (operator === "+") {
  alert(num1 + num2);
} else if (operator === "-") {
  alert(num1 - num2);
} else if (operator === "*") {
  alert(num1 * num2);
} else if (operator === "/") {
  alert(num1 / num2);
} else if (operator === "%") {
  alert(num1 % num2);
} else {
  alert("Invalid Operator");
}
