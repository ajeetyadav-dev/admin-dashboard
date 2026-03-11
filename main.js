let menuBtn =
document.getElementByID("menuBtn");
let sidebar =
document.querySelector(".sidebar");
menuBtn.onclick = function(){
    sidebar.classList.toggle("active"); 
    
}