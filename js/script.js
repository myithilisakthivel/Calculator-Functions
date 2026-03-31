let sound = new Audio("Button sound.mp3");

function play() {
    sound.currentTime = 0;
    sound.play();
}

// 🌗 Dark Mode
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Get Values
function getValues() {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    return { n1, n2 };
}

function display(val) {
    document.getElementById("result").innerText = "Result: " + val;
}

// Basic
function add() {
    let v = getValues();
    display(v.n1 + v.n2);
}

function subtract() {
    let v = getValues();
    display(v.n1 - v.n2);
}

function multiply() {
    let v = getValues();
    display(v.n1 * v.n2);
}

function divide() {
    let v = getValues();
    if (v.n2 === 0) return alert("Cannot divide by zero");
    display(v.n1 / v.n2);
}

// Advanced
function power() {
    let v = getValues();
    display(Math.pow(v.n1, v.n2));
}

function sqrt() {
    let v = getValues();
    display(Math.sqrt(v.n1));
}

function cuberoot() {
    let v = getValues();
    display(Math.cbrt(v.n1));
}

// Scientific
function sin() {
    let v = getValues();
    display(Math.sin(v.n1));
}

function cos() {
    let v = getValues();
    display(Math.cos(v.n1));
}

function tan() {
    let v = getValues();
    display(Math.tan(v.n1));
}

function log() {
    let v = getValues();
    display(Math.log10(v.n1));
}

// Clear
function clearAll() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    display("");
}

// ⌨️ Keyboard
document.addEventListener("keydown", function(e) {
    if (e.key === "+") add();
    if (e.key === "-") subtract();
    if (e.key === "*") multiply();
    if (e.key === "/") divide();
    if (e.key === "Enter") add();
});