let _time = document.getElementById("time");
let _date = document.getElementById("date");
let options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
let _newDate = new Date().toLocaleDateString('en-US',options);
_date.textContent = _newDate;

setInterval(() => {
    let _newTime = new Date().toLocaleTimeString('en-US', { hour12: true });
    let [time, ampm] = _newTime.split(" "); 
    _time.innerHTML = `
    ${time}<span class="text-xl align-super ml-1">${ampm}</span>
  `;
}, 1000);


// Setting Icon

let settingIcon = document.getElementById("setting");
let modal = document.getElementById("modal");
let closeModal = document.getElementById("close_modal");
function OpenModal() {
  modal.classList.remove("translate-x-full");
  modal.classList.add("translate-x-0");
}
function CloseModal() {
  modal.classList.remove("translate-x-0");
  modal.classList.add("translate-x-full");
}
settingIcon.addEventListener("click", () => {
  OpenModal();
});

closeModal.addEventListener("click", () => {
  CloseModal();
});

document.addEventListener("click", function (e) {
  if (modal.classList.contains("translate-x-0")) {
    if (!modal.contains(e.target) && !settingIcon.contains(e.target)) {
      CloseModal();
    }
  }
});


// Custom Colors

let background_Color = document.getElementById("background");
let text_Color = document.getElementById("text");
let main_text = document.querySelectorAll(".text_color");

window.addEventListener("load", () => {
  let savedBackground = localStorage.getItem("setbg");
  let savedtext = localStorage.getItem("setText");

  if (savedBackground) {
    document.body.style.backgroundColor = savedBackground;
    background_Color.value = savedBackground;
  } else {
    document.body.style.backgroundColor = "#000000";
    background_Color.value = "#000000";
  }

  if (savedtext) {
    main_text.forEach(element => {
      element.style.color = savedtext;
    });
    text_Color.value = savedtext;
  } else {
    main_text.forEach(element => {
      element.style.color = "#ffffff";
    });
    text_Color.value = "#ffffff";
  }
});


background_Color.addEventListener("input",()=>{
  document.body.style.backgroundColor = background_Color.value;
  localStorage.setItem("setbg" , background_Color.value);
});

text_Color.addEventListener("input",()=>{
  main_text.forEach(element => {
    element.style.color = text_Color.value;
    localStorage.setItem("setText" , text_Color.value);
  });
})


// Image set as a background
const input = document.getElementById("bgInput");
const resetBtn = document.getElementById("resetBg");

const savedBg = localStorage.getItem("backgroundImage");
if (savedBg) {
  document.body.style.backgroundImage = `url(${savedBg})`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
}

input.addEventListener("change", (e)=>{
  let file = e.target.files[0];
  if (file) {
    let current = localStorage.getItem("backgroundImage");
    if (current) {
      localStorage.setItem("previousImage",current);
    }
    let reader = new FileReader();
    reader.onload = (e)=>{
      let imageUrl = e.target.result;
      document.body.style.backgroundImage = `url(${imageUrl})`;
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      localStorage.setItem("backgroundImage", imageUrl);
      CloseModal();
    }
    reader.readAsDataURL(file);
  }
})


let defaultBgColor = window.getComputedStyle(document.body).backgroundColor;
resetBtn.addEventListener("click", () => {
  let prev = localStorage.getItem("previousImage");
  if (prev) {
    document.body.style.backgroundImage = `url(${prev})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";

    localStorage.setItem("backgroundImage", prev);
    localStorage.removeItem("previousImage")
  } else {
    document.body.style.backgroundImage ="none";
    let savedBgColor = localStorage.getItem("setbg") || "black";
    document.body.style.backgroundColor = savedBgColor;
    localStorage.removeItem("backgroundImage");
  }
  
});