window.addEventListener("scroll", function(){

const navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.style.background = "#020617";
}
else{
navbar.style.background = "rgba(2,6,23,0.8)";
}

});