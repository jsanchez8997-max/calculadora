let cur = "0", prev = "", operator = "", justEq = false;
const mainEl = document.getElementById("main");
const histEl = document.getElementById("hist");

function upd() {
    let d = cur.length > 12
    ? parseFloat(cur).toPrecision(10).replace(/\.?0+$/, "")
    : cur;
    mainEl.textContent = d;
}
function num(n) {
if (justEq) {cur= "0"; justEq=false;}
if (cur === "0" && n !== ".") cur = n;
else if (cur.length < 15) cur += n;
upd();
}

function dot() {
    if (justEq) {cur= "0"; justEq=false;}
    if (!cur.includes(".")) {
        cur += ".";
        upd();
    }
}

function op(o) {
    justEq = false;
    if (operator && prev !== "") {
        let r = calc();
        cur = String(r);
        upd();
    }
    prev = cur;
    operator = o;
    cur = "0";
    const sym = { "/" : "÷", "*" : "x", "-" : "-", "+" : "+", "%" : "%" }[o] || o;
    histEl.textContent = prev + " " + sym;
}
function calc() {
    let a = parseFloat(prev), b = parseFloat(cur);
    if (operator === "/") return b === 0? "Error" : + ((a / b).toPrecision(10).replace(/\.?0+$/, ''));
    if (operator === "*") return + ((a * b).toPrecision(10).replace(/\.?0+$/, ''));
    if (operator === "-") return + ((a - b).toPrecision(10).replace(/\.?0+$/, ''));
    if (operator === "+") return + ((a + b).toPrecision(10).replace(/\.?0+$/, ''));
    if (operator === "%") return + ((a * b / 100).toPrecision(10).replace(/\.?0+$/, ''));
    return b;
}

function eq() {
    if (!operator || prev === "") return;
    let r = calc();
    const sym = { "/" : "÷", "*" : "x", "-" : "-", "+" : "+", "%" : "%" }[operator] || operator;
    histEl.textContent = prev + " " + sym + " " + cur + " =";
    cur = String(r);
    prev = ""; operator = ""; justEq = true;
    upd();
}
function clearAll() {
    cur = "0";
    prev = "";
    operator = "";
    justEq = false;
    histEl.textContent = "\u00A0";
    upd();
}

  function del () {
    if (justEq) { clearAll(); return; }
    cur = cur.length > 1 ? cur.slice(0, -1) : '0';
    upd();
}

function toggleSign() {
    if (cur !== "0") {
        cur = cur.startsWith("-") ? cur.slice(1) : "-" + cur;
        upd();
    }
}

