// task 1
const conversion = document.getElementById('conversion')
const input = document.getElementById('input')
const celFah = document.getElementById('celFah')
const Fahcel = document.getElementById('Fahcel')
const result = document.getElementById('result')

function convert() {


    if (input.value === "") {
        Error("Please enter a temperature.");
        return;
    }

    if (isNaN(input.value)) {
        alert("Please enter a numeric value.");
        return;
    }

    if (conversion.value === "celFah") {
        temp = Number(input.value)
        temp = temp * 9 / 5 + 32
        result.textContent = temp + " Fahrenhiet "

    }

    else if (conversion.value === "Fahcel") {
        temp = Number(input.value)
        temp = (temp - 32) * 5 / 9
        result.textContent = temp + " Celsius"

    }

    else {
        result.textContent = "Select a Unit"
    }
    // task 1 end

}
// task 2 start
const form = document.getElementById("marksForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let inputs = document.getElementsByClassName("marksInput");

    // Validation
    for (let i = 0; i < inputs.length; i++) {

        let marks = Number(inputs[i].value);

        if (isNaN(marks) || marks < 1 || marks > 100) {
            alert("Please enter numeric marks between 1 and 100.");
            return;
        }
    }

    // Get values
    let maths = Number(document.getElementById("maths").value);
    let eng = Number(document.getElementById("eng").value);
    let phy = Number(document.getElementById("phy").value);
    let chem = Number(document.getElementById("chem").value);
    let pst = Number(document.getElementById("pst").value);

    // Total
    let total = maths + eng + phy + chem + pst;

    // Percentage
    let percentage = (total / 500) * 100;

    // Grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else {
        grade = "Fail";
    }

    // Display Result
    document.getElementById("output").innerHTML = `
        <h2>Total: ${total}/500</h2>
        <h2>Percentage: ${percentage.toFixed(2)}%</h2>
        <h2>Grade: ${grade}</h2>
    `;
});
// task 3 
function table() {
    const table = document.getElementById("tableOf").value;
    const tableResult = document.getElementById("tableResult");

    if (isNaN(table) || table === "") {
        alert("Please enter a valid number.");
        tableResult.innerHTML = "";
        return;
    }

    result.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        tableResult.innerHTML += table + " x " + i + " = " + (table * i) + "<br>";
    }
}
// task 3 ended
// task 4 start
function checkNumber() {
    let num = Number(document.getElementById("number").value);
    let resultTwo = document.getElementById("resultTwo")

    if (isNaN(num)) {
        alert("Please enter a number.");
        return;
    }

    // Even or Odd
    if (num % 2 === 0) {
        resultTwo.innerHTML = num + " is Even<br>";
    } else {
        resultTwo.innerHTML = num + " is Odd<br>";
    }

    // Prime or Not Prime
    let prime = true;

    if (num <= 1) {
        prime = false;
    } else {
        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                prime = false;
            }
        }
    }

    if (prime) {
        resultTwo.innerHTML = num + " is Prime ";
    } else {
        resultTwo.innerHTML += num + " is Not Prime";
    }
}
// task 4 end
// task 5 start
function lightMode() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
}

function darkMode() {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
}

