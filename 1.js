const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let firstpassword = ""
firstpassEl = document.getElementById("firstpass-el")
secondpassEl = document.getElementById("secondpass-el")
let secondpassword = ""

function generatepassword() {
    firstpassword = ""
    console.log("gen pass")
    for (let i = 0; i < 15; i++) {
    let randomnum = Math.floor(Math.random() * characters.length)
    console.log(randomnum)
    firstpassword += characters[randomnum]
    console.log(firstpassword)
    }
    secondpassword = ""
    for (let i = 0; i < 15; i++) {
    let randomnum = Math.floor(Math.random() * characters.length)
    secondpassword += characters[randomnum]
    }

    firstpassEl.textContent = firstpassword
    secondpassEl.textContent = secondpassword
}

