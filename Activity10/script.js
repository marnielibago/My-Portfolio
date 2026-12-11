
let x = 0;
let y = 0;
let z = 0;

// ONMOUSEMOVE EVENT
function myMoveFunction() {
    z += 1;
    document.getElementById("demo1").innerHTML = z;
}

// ONMOUSEENTER EVENT
function myEnterFunction() {
    x += 1;
    document.getElementById("demo2").innerHTML = x;
}

// ONMOUSEOVER EVENT
function myOverFunction() {
    y += 1;
    document.getElementById("demo3").innerHTML = y;
}
