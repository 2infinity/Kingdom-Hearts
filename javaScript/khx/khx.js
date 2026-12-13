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


// ALL SHOULD BE EXPORTED TO ALL OF THE SITES   VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV





// Displaying Options

// Variables for the menu.r
const options = document.querySelector(".options");
const worlds = document.getElementById("worldOption");
const story = document.getElementById("storyOption");
const unions = document.getElementById("unionOption"); 

// Variables for the xBtn
const xBtns = document.querySelectorAll(`.xBtn`);

const storyXbtn = document.getElementById("storyXbtn");
const unionXbtn = document.getElementById("unionXbtn");
const worldXbtn = document.getElementById("worldXbtn");

// Variables for menuBtns
const storyBtn = document.getElementById("storyBtn");
const worldBtn = document.getElementById("worldsBtn");
const unionBtn = document.getElementById("unionBtn");



// Story Section
function storyDisplayX(){
  story.style.display = "none";
}

function storyDisplay(){
  story.style.display = "block";
}

function worldDisplayX(){
  worlds.style.display = "none";
}
function worldDisplay(){
  worlds.style.display = "block";
}

function unionDisplayX(){
  unions.style.display = "none";
}
function unionDisplay(){
  unions.style.display = "block";
}


//EventListeners for the displays
storyBtn.addEventListener("click", storyDisplay);
storyXbtn.addEventListener("click", storyDisplayX);
unionXbtn.addEventListener("click", unionDisplayX);
unionBtn.addEventListener("click", unionDisplay);
worldBtn.addEventListener("click", worldDisplay);
worldXbtn.addEventListener("click", worldDisplayX);