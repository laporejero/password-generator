const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let passwordLength = 15;
const password1 = document.getElementById("password-1");
const password2 = document.getElementById("password-2");
const password3 = document.getElementById("password-3");
const password4 = document.getElementById("password-4");
let passwordIcon = document.getElementsByClassName("password-icon");
const passwordDisplay = document.querySelectorAll(".password-display");

function generate() {
    let password = "";

    for (let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    return password;
}

function generatePasswords() {
    let pass1 = generate();
    let pass2 = generate();
    let pass3 = generate();
    let pass4 = generate();

    for (let i = 0; i < passwordIcon.length; i++) {
        passwordIcon[i].classList.add("hidden");
    }

    password1.textContent = pass1;
    password2.textContent = pass2;
    password3.textContent = pass3;
    password4.textContent = pass4;
}

passwordDisplay.forEach((display) => {
    display.addEventListener("click", function () {
        const text = display.querySelector("p").textContent;

        if (!text) return;

        navigator.clipboard.writeText(text).then(() => {
            alert("Password copied to clipboard");
        }).catch((err) => {
            console.error("Failed to copy password: ", err);
        });
    });
});