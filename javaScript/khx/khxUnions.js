const menuBtn = document.getElementById("menuBtn");
const bar1 = document.getElementById("bar1");
const bar2 = document.getElementById("bar2");
const menuIcon2 = document.getElementById("menu-icon2");
const menu = document.getElementById("menu")
const Icon = document.querySelectorAll(".Icons");


//audio\\
const getItem = document.getElementById("getItem");
const selectItems = document.getElementById("selectItems");
const cursorMove = document.getElementById("cursorMove");


menuBtn.addEventListener("mouseenter", () =>{
  cursorMove.currentTime = 0.15;
  cursorMove.play();
});

Icon.forEach(e=>{
  e.addEventListener("mouseenter", ()=>{
    cursorMove.currentTime = 0.15;
    cursorMove.play();
  });
  e.addEventListener("click", ()=>{
    selectItems.play();
  })
});


menuBtn.addEventListener("click", ()=>{
  bar1.classList.toggle('open');
  bar2.classList.toggle("open");
  menu.classList.toggle("open");
  menuIcon2.classList.toggle("open");
  selectItems.currentTime = 0;
  selectItems.play();
});

document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !menuIcon2.contains(e.target)) {
    menu.classList.remove("open");
    menuIcon2.classList.remove("open");
    bar1.classList.remove("open");
    bar2.classList.remove("open");
  }
});

//Import above^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

const foretellers = document.querySelectorAll(".foretellers");
const foretellers2 = document.querySelectorAll(".foretellers2");
const moms = document.getElementById("moms");

foretellers.forEach(e=>{
  e.addEventListener("mouseover",()=>{
    cursorMove.currentTime = 0.15;
    cursorMove.play();
  });
});

foretellers2.forEach(e=>{
  e.addEventListener("mouseover",()=>{
    cursorMove.currentTime = 0.15;
    cursorMove.play();
  });
});

moms.addEventListener("mouseover", ()=>{
  cursorMove.currentTime = 0.15;
  cursorMove.play();
});