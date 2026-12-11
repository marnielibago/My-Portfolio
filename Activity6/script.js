
function myFunction() {
    let fullName = prompt("Full Name:", "Enter full name here");

    if (fullName === null) {
        return;
    }

    document.getElementById("greetingBox").hidden = false;

    if (fullName.trim() === "") {
        document.getElementById("demo").innerHTML = "The field is required.";
    } else {
        document.getElementById("demo").innerHTML =
            "Hello, " + fullName.trim() + "! How are you today?";
    }
}

function mySecondFunction() {
    document.getElementById("specialBox").hidden = false;

    document.getElementById("mine").innerHTML = "You are mine.";
}
