let button = document.getElementById("myButton");
let massage = document.getElementById("message");
let clickCount = 0;

button.addEventListener("click", function(){
    clickCount++;
    if (clickCount === 1){
        message.style.display="block";
        message.innerHTML = "╭∩╮( •̀_•́ )╭∩╮. <br>isa pang click";
    }
    else if (clickCount === 2) {
        message.textContent = "joke lang labyu"
    }
    
});


