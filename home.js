const sub = document.querySelector('.sub-con');
const con1 = document.querySelector('.hehe-0');
const con2 = document.querySelector('.hehe-1');
const con3 = document.querySelector('.hehe-2');
const con4 = document.querySelector('.hehe-3');
const con5 = document.querySelector('.hehe-4');
const con6 = document.querySelector('.hehe-5');
const countDown = document.querySelector('.hehehe');
const start = document.querySelector('.start');
const halolo = document.querySelector('.cover');
const hehehe = document.querySelector('.halohe');



let images = [{id : 1, images : "banana.jpg"},
               {id : 2, images : "banana.jpg"},
               {id : 3, images : "banana.jpg"},
               {id : 4, images : "banana.jpg"},
               {id : 5, images : "banana.jpg"},
               {id : 6, images : "banana.jpg"}
              ];
let numCLick = 0;

selecting();

function selecting() {
  const randomNum = Math.floor(Math.random() * 6);
  let lala = '';
  images.forEach((hehe, index) => {
    if (index === randomNum) {
      hehe.images = "monkey.jpg";
    }

    lala += `
      <div class="con hehe-${index}">
        <img src="${hehe.images}" alt="">
        <div class="div1"></div>
        <div class="div2"></div>
      </div>
    `;

  
  });

  sub.innerHTML = lala;
  // Re-attach event listeners to the new `.con` elements
  document.querySelectorAll('.con').forEach((element, index) => {
    element.addEventListener('click', () => {
      numCLick++;
      if (index === randomNum) {
        setTimeout(() => {
          displayResult('Game Over');
          hehehe.style.visibility = "visible";
        }, 1000);
      } else if (numCLick === 5 && index !== randomNum) {
        setTimeout(() => {
          displayResult('You win!!');
          hehehe.style.visibility = "visible";
        }, 1000);
        numCLick = 1; // Reset after winning
      }


      const clickedDiv1 = element.querySelector('.div1');
      const clickedDiv2 = element.querySelector('.div2');
      halo(clickedDiv1, clickedDiv2);
    });
  });


}


function halo(hehe,huhu){
    hehe.style.transform = "translateX(-30px)";
    huhu.style.transform = "translateX(30px)";
    hehe.style.opacity = "0";
    huhu.style.opacity = "0";
}

let timdeId;
let index2 = 6;
start.addEventListener('click',()=>{
    
    countDown.style.visibility = "visible";

    clearInterval(timdeId);
    timdeId = setInterval(()=>{
      index2--;
      countDown.textContent = index2;
      if(index2 === 0){
        
        clearInterval(timdeId);
        index2 = 5;
        countDown.textContent = index2;
        countDown.style.visibility = "hidden";
        halolo.style.opacity = "0";
        halolo.style.visibility = "hidden";
     
      }
    },800);

    start.disabled = true;
  
});


function displayResult(keke){
  hehehe.innerHTML = `<h1 class = "header-over">${keke}</h1>
  <div class = "button-part">
  <button class ="btn-qt">Quit</button>
  <button class ="btn-retry">Retry</button>
  </div>
`
const btnQuit = document.querySelector('.btn-qt');
btnQuit.addEventListener('click',()=>{
  window.location.href = "index.html";
});
const btnRetry1 = document.querySelector('.btn-retry');
  btnRetry1.addEventListener('click', () => {
    btnRetry();
  });
}


function btnRetry() {
  
  start.disabled = false;
  numCLick = 0; // Reset click count
  index2 = 6; // Reset countdown index if necessary
  hehehe.style.visibility = "hidden"; // Hide result modal
  halolo.style.opacity = "1"; // Reset game area opacity
  halolo.style.visibility = "visible";// Reset game area visibility
  images.forEach((hehe)=>{
  hehe.images = "banana.jpg";
 });
   
  selecting(); // Reinitialize the grid
}
