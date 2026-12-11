
function generateNum1() {
    // Generate a random number from 1 to 100
    let num1 = Math.floor(Math.random() * 100 + 1);

    document.getElementById("num1Show").innerHTML = num1;
}

function clearNum1() {
    // Reset the displayed number to 0
    document.getElementById("num1Show").innerHTML = "0";
}
