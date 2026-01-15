let box = document.querySelector(".box")
let score = document.querySelector(".h")
let s = document.querySelector(".s")



  let relos =  setTimeout(()=>{
location.reload()
    }, 10000)

let sum =1


let random = { 
    one: () => {
      box.classList.remove("lo", "bl", "sl");
      box.classList.add("ol");
    },
    two: () => {
      box.classList.remove("ol", "bl", "sl");
      box.classList.add("lo");
    },
    three: () => {
      box.classList.remove("ol", "lo", "sl");
      box.classList.add("bl");
    },
    four: () => {
      box.classList.remove("ol", "lo", "bl");
      box.classList.add("sl");
    }
  };
  
  function runRandomMove(){
    let keys = Object.keys(random)
    let randomkey = keys[Math.floor(Math.random() * keys.length)]
    random[randomkey]()
  }


  setInterval(runRandomMove, 300);

  function getRandomCss(element) {
    const animations = ["moveLeft", "moveRight", "moveUp", "moveDown"];
    const randomIndex = Math.floor(Math.random() * animations.length);
    const randomAnimation = animations[randomIndex];
    
    element.style.animation = `${randomAnimation} 0.3s linear`; // أسرع
  }

  
  
let zero = document.getElementById("zero")

let highScore = localStorage.getItem("highScore") || 0;
zero.innerHTML = highScore;

box.addEventListener('click',()=>{
score.innerHTML=sum++

if (sum === 11){
    score.classList.add("green-numb");
    s.innerHTML = "جيد";
    s.classList.add("red");
}

if (sum >= highScore) {
    highScore = sum;
    localStorage.setItem("highScore", highScore);  
}


})




