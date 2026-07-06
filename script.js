const mode=document.getElementById("theme-toggle");
const lengthInput = document.getElementById("length");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateButton = document.getElementById("generate");
const passwordBox = document.getElementById("password");
const copyButton = document.getElementById("copy");

const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

mode.addEventListener("click",()=>{
    if(document.body.className=="light"){
        document.body.className = "dark";
        mode.textContent="🌙";
    }
    else if( document.body.className =="dark"){
        document.body.className = "light";
        mode.textContent="🌞";
    }
        
})

generateButton.addEventListener("click", () => {
    const passwordlength=parseInt(lengthInput.value);
    let characterPool="";

    if (uppercase.checked) {
        characterPool += upperChars;
    }

    if ( lowercase.checked) {
        characterPool += lowerChars;
    }

    if (numbers.checked) {
        characterPool += numberChars;
    }

    if (symbols.checked) {
        characterPool += symbolChars;
    }

    if (characterPool === "") {
        alert("Select at least one character type.");
        return;
    }
    
    let password="";

    for(let i=0;i<passwordlength;i++){
        const randomIndex = Math.floor(Math.random() * characterPool.length);
        const randomChar = characterPool[randomIndex];
        password+=randomChar;
    }

    passwordBox.value = password;
});

copyButton.addEventListener("click", () => {

    navigator.clipboard.writeText(passwordBox.value);

    alert("Password copied to clipboard!");

});