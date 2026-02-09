
/* ===============================
   DARK MODE
================================ */

function toggleDark(){
document.body.classList.toggle("dark");
}

/* ===============================
   MOBILE MENU
================================ */

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("show");
}

/* ===============================
   PROJECT FILTER
================================ */

function filterProjects(category){

let projects = document.querySelectorAll(".project");
let buttons = document.querySelectorAll(".filter-btns button");

buttons.forEach(btn => btn.classList.remove("active"));
event.target.classList.add("active");

projects.forEach(project => {

if(category === "all"){
project.style.display = "block";
}
else if(project.classList.contains(category)){
project.style.display = "block";
}
else{
project.style.display = "none";
}

});

}

/* ===============================
   CONTACT FORM
================================ */

function submitForm(e){
e.preventDefault();
alert("Message Sent! (Demo)");
}

/* ===============================
   SCROLL ANIMATION
================================ */

const observer = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.style.opacity = 1;
entry.target.style.transform = "translateY(0)";
}
});
});

document.querySelectorAll("section").forEach(sec=>{
sec.style.opacity = 0;
sec.style.transform = "translateY(50px)";
sec.style.transition = "0.6s";
observer.observe(sec);
});

