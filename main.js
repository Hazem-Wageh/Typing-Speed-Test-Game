let lvl = document.querySelector(".lvl");
let seconds = document.querySelector(".seconds");
let startbtn = document.querySelector(".start");
let theWord = document.querySelector(".the-word");
let input = document.querySelector(".input");
let upcomingWords = document.querySelector(".upcoming-words");
let timeSpan = document.querySelector(".time span");
let scoreTotal = document.querySelector(".score span.total");
let scoreGot = document.querySelector(".score span.got");
let finish = document.querySelector(".finish");


const words = [
    "Hello",
    "Programming",
    "Code",
    "Javascript",
    "Town",
    "Country",
    "Testing",
    "Youtube",
    "Linkedin",
    "Twitter",
    "Github",
    "Leetcode",
    "Internet",
    "Python",
    "Scala",
    "Destructuring",
    "Paradigm",
    "Styling",
    "Cascade",
    "Documentation",
    "Coding",
    "Funny",
    "Working",
    "Dependencies",
    "Task",
    "Runner",
    "Roles",
    "Test",
    "Rust",
    "Playing"
];

let levelObject = {
    "Easy": 5,
    "Normal": 10,
    "Hard": 3
}
let levelDefault = "Normal";
lvl.innerHTML = levelDefault;
seconds.innerHTML = levelObject[levelDefault];
timeSpan.innerHTML = levelObject[levelDefault];
scoreTotal.innerHTML = words.length


startbtn.onclick = function(){
    startbtn.remove();
    input.focus();
    theWordArray();
}


function theWordArray() {
    let randomWord = words[Math.floor(Math.random() * words.length)];
    let wordIndex = words.indexOf(randomWord)
    words.splice(wordIndex, 1);
    theWord.innerHTML = randomWord;
    upcomingWords.innerHTML = ""
    for (let i = 0; i < words.length; i++) {
        let div = document.createElement("div");
        let textDiv = document.createTextNode(words[i]);
        div.appendChild(textDiv);
        upcomingWords.appendChild(div);
    };
    play();
}

function play() {
    timeSpan.innerHTML = levelObject[levelDefault];
    let intervalIndex = setInterval(()=>{
        timeSpan.innerHTML--
        if(timeSpan.innerHTML == "0"){
            clearInterval(intervalIndex);
            if(theWord.innerHTML.toLocaleLowerCase() == input.value.toLowerCase()){
                scoreGot.innerHTML++
                input.value = "";
                if(words.length > 0){
                    theWordArray();
                }else{
                    let span = document.createElement("span");
                    span.className = "good";
                    let txtSpan = document.createTextNode("congratz");
                    span.appendChild(txtSpan);
                    finish.appendChild(span);
                }
                
            }else{
                
                let span = document.createElement("span");
                span.className = "bad";
                let txtSpan = document.createTextNode("Game Over");
                span.appendChild(txtSpan);
                finish.appendChild(span);

            }            
        }
    }, 1000);
    
}