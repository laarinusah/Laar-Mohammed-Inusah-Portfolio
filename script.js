const year = document.getElementById("year");

year.textContent = new Date().getFullYear();
const darkBtn = document.getElementById("darkBtn");


darkBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark");

});