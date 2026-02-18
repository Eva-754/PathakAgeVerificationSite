const myText = document.getElementById("ageLabel");
const mySubmit = document.getElementById("submitHere");
const myResult = document.getElementById("output");

let age;

mySubmit.onclick = function() {
    age = myText.value;
    age = Number(age);

    if (isNaN(age) || (age < 0)) {
        myResult.textContent = "Please enter a valid age value";
    }

    else if (age <= 5) {
        myResult.textContent = "You are probably about to start kindergarten or you are too early to start school";
    }

    else if (age < 11 ) {
        myResult.textContent = "You're in elementary school";
    }
    
    else if (age >= 11 && age < 13) {
        myResult.textContent = "Welcome to middle school";
    }

    else if (age < 18) {
        myResult.textContent = "How is high school?";
    }

    else if (age >= 18 && age < 22) {
        myResult.textContent = "How's the college life treating you?";
    }

    else if (age == 22) {
        myResult.textContent = "What career are you looking forward to now?";
    }

    else if (age > 22 && age <= 45) {
        myResult.textContent = "You're a working adult!";
    }

    else {
        myResult.textContent = "You are in your retirement!"
    }
        

};