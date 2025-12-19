let show  = document.querySelector(".show");
let show1 = document.querySelector(".show1");
let Hamburger = document.getElementById("hamburger");
let hambar = document.querySelector(".hambar")
console.log(hambar)
let time = document.querySelector(".time")
// hambar.classList.add("hiddenicon")
console.log(time)

Hamburger.addEventListener("click", function(){
    document.getElementById("menu-box").classList.toggle("menuboxtop")
    if(time.classList.contains("hiddenicon")){
        hambar.classList.add("hiddenicon");
        time.classList.remove("hiddenicon")
    }else{
        hambar.classList.remove("hiddenicon");
        time.classList.add("hiddenicon")
    }
    

})

window.onscroll = function(){
    if(window.pageYOffset>50){
        document.querySelector(".nav").classList.add("bg")
    }else{
        document.querySelector(".nav").classList.remove("bg")
    }
}