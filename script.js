let listIntruc = ['1, There are 6 box 1 contain a monkey while the other are contains 4 banana. ',
                   '2, Open a 4 box!.!', '3, If the box you open is monkey you lose.',
                   '4, If you open all banana box you win.'];

let index = 0;
let index2 = 0;

let first = 0;
const prev = document.querySelector('.btn-prev-js');
const next = document.querySelector('.btn-next-js');
const instruction = document.querySelector('.instruction-js');
const confirma = document.querySelector('.confirm-js');
const checking = document.querySelector('.confirm');
const playBtn = document.querySelector('.play');
const btnHalo = document.querySelector('.heho');
let isCLick = false;
let timdeId;
let reponde = 'Humana sana yati';


function disPlayIntruct(halo){
   const hehe = halo ? listIntruc[index] : listIntruc[0];
   if(!hehe){

    return;
   }
   if(index2 < hehe.length){
    instruction.textContent += hehe[index2];
    index2++;
    clearTimeout(timdeId);
    timdeId = setTimeout(()=>disPlayIntruct(halo),100);
   }
  }


function reset(){
    instruction.textContent = '';
    index2 = 0;
}

next.addEventListener('click',()=>{
    isCLick = true;
    if(index >= listIntruc.length-1){
    
     index = listIntruc.length -1;
    
    }else {
        index++;
    }

    if(index === listIntruc.length-1){
        confirma.style.visibility = "visible";
        reponde = 'Please check done.';
        
    }

    reset();
    disPlayIntruct(true);
});

prev.addEventListener('click',()=>{
  index--;
  if(index < 0){
   index = 0;
}

if(index != listIntruc.length-1){
    confirma.style.visibility = "hidden";
    
}

  reset()
  disPlayIntruct(true);
});

disPlayIntruct(true);

function checkConfirmation(){
   if(checking.checked){
     window.location.href = "home.html";
   }else if(index === listIntruc.length -1){
      btnHalo.textContent = "E check sa na oi wala ka kita ana nga done?";
   }else{
    btnHalo.textContent = reponde;
   }
   checking.checked = false;
   
}

playBtn.addEventListener('click',checkConfirmation);






