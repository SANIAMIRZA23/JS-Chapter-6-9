// --- QUE NO:01
// var a = 10;
// document.write("Result:<br>");
// document.write("The value of a is: " + a + "<br><br>");

// document.write("The value of ++a is: " + (++a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a++ is: " + (a++) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of --a is: " + (--a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a-- is: " + (a--) + "<br>");
// document.write("Now the value of a is: " + a + "<br>");

// --- QUE NO:02
// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;

// document.write("<br><br>");
// document.write("a is: " + a + "<br>");
// document.write("b is: " + b + "<br>");
// document.write("result is: " + result + "<br><br>");

// document.write("--a = 1<br>");         // a becomes 1
// document.write("--a - --b = 1 - 0 = 1<br>"); // b becomes 0
// document.write("--a - --b + ++b = 1 + 1 = 2<br>"); // b becomes 1 again
// document.write("--a - --b + ++b + b-- = 2 + 1 = 3<br>"); // use b (1), then b becomes 0

// --- QUE NO:03
// var userName = prompt("Enter your name:");
// document.write("Hello, " + userName + "! Welcome to the website.");

// --- QUE NO:04
// var number = prompt("Enter a number to show its multiplication table:");

// if (number === null || number.trim() === "") {
//     number = 5;
// }

// number = Number(number);
// document.write("<h2>Multiplication Table of " + number + "</h2>");

// for (var i = 1; i <= 10; i++) {
//     document.write(number + " x " + i + " = " + (number * i) + "<br>");
// }

// --- QUE NO:05
// var subject1 = prompt("Enter name of subject 1:");
// var subject2 = prompt("Enter name of subject 2:");
// var subject3 = prompt("Enter name of subject 3:");

// var totalMarks = 100;

// var marks1 = +prompt("Enter obtained marks for " + subject1 + ":");

// var marks2 = +prompt("Enter obtained marks for " + subject2 + ":");
// var marks3 = +prompt("Enter obtained marks for " + subject3 + ":");

// var totalObtained = marks1 + marks2 + marks3;
// var totalAllMarks = totalMarks * 3;
// var overallPercentage = (totalObtained / totalAllMarks) * 100;

// var percent1 = (marks1 / totalMarks) * 100;
// var percent2 = (marks2 / totalMarks) * 100;
// var percent3 = (marks3 / totalMarks) * 100;

// document.write("<table border='1' cellspacing='0' cellpadding='10'>");
// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
// document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td><td>" + percent1.toFixed(0) + "%</td></tr>");
// document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td><td>" + percent2.toFixed(0) + "%</td></tr>");
// document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td><td>" + percent3.toFixed(0) + "%</td></tr>");
// document.write("<tr><th></th><th>" + totalAllMarks + "</th><th>" + totalObtained + "</th><th>" + overallPercentage.toFixed(0) + "%</th></tr>");
// document.write("</table>");

              // --- THE END ---