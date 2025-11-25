// const typingElement = document.querySelector('.title1');

// const typingText = typingElement.innerText;

// let index = 4;
// let timerId = null;

// function startTyping(){
//     let newText = typingText.slice(0, index);

//    timerId= typingElement.innerText = newText;
//       setTimeout(() => {
//         startTyping()
//      }, 200);

//      if(index > typingText.length){
//         index = 4;
//      }else(
//         index++
//      )
// }

// startTyping()

const typingElement = document.querySelector('.title1');

const typingText = typingElement.innerText ;

let index = 0;

function startTyping(){
    let newText = typingText.slice(0, index);
    
    typingElement.innerText = newText; 
    setTimeout(()=>{
     startTyping()
    },200);

    
    if( index > typingText.length){
        index = 0;
    }else{
        index++;
    }

}
startTyping()

// title2

const typingSecondTyping = document.querySelector('.titleText2');

const innerSecondTyping = typingSecondTyping.innerText;

let index2 = 1;

function startingTyping(){
    let newSecondText = innerSecondTyping.slice(0 ,index2);
    
    typingSecondTyping.innerText = newSecondText;
    
    setTimeout(() => {
        startingTyping()
    }, 200);
    index2++;
}
startingTyping()

// about me section 

// const circle = document.querySelector('.circle');

// const followed_cicle = document.querySelector('.followed_cicle');



// circle.style.opacity = "1";
// followed_cicle.appendChild (circle);

// window.addEventListener("DOMContentLoaded", function () {
//     const circle = document.querySelector('.circle');
//     const followed_cicle = document.querySelector('.followed_cicle');

//     circle.style.opacity = "1";
//     followed_cicle.appendChild(circle);
// });

//  function positionCircle() {
//     const barWidth = bar.offsetWidth;
//     const circleWidth = circle.offsetWidth;

//     // Move circle toward the right edge
//     circle.style.position = "absolute";
//     circle.style.left = (barWidth - circleWidth) + "px";
//     circle.style.top = "-16px"; // moves circle up to sit above the bar
//   }