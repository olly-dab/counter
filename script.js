let count=0;
const countDisplay=document.getElementById("Count");
const button=document.getElementById("increaseBTN");
button.addEventListener("click",
function(){
    count = count+1;
    countDisplay.textContent=count;
}
    



)