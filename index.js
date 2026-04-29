let count = 0;
let countEl = document.getElementById("count-el");
let saveEl = document.getElementById("save-el");

function increment (){
    count++;
    countEl.innerText = count;
}

function save() {
let savedEntry = ` ${count} - `;
saveEl.textContent += savedEntry;
count =0;
countEl.innerText = count;
}

let welcomeEl = document.getElementById("welcome-el");
let name = "Lala";
let greeting = `Hello, ${name}`;
welcomeEl.innerText = greeting;
welcomeEl.innerText += "👋";
