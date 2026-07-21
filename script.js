/* =========================
   R FORCE FITNESS WEBSITE
   SCRIPT JS
========================= */



// =========================
// MOBILE MENU
// =========================


const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});





// Close menu after clicking link

document.querySelectorAll(".nav-links a").forEach(link => {


    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });


});








// =========================
// NAVBAR BACKGROUND CHANGE
// =========================


window.addEventListener("scroll",()=>{


    const header = document.querySelector("header");


    if(window.scrollY > 50){

        header.style.background="rgba(0,0,0,0.95)";

    }

    else{

        header.style.background="transparent";

    }


});








// =========================
// SCROLL REVEAL ANIMATION
// =========================


const revealElements = document.querySelectorAll(
"section, .card, .plan-card, .gallery-grid img, .review-card"
);



const revealOnScroll = ()=>{


    revealElements.forEach(element=>{


        const elementTop =
        element.getBoundingClientRect().top;


        const windowHeight =
        window.innerHeight;



        if(elementTop < windowHeight - 100){


            element.style.opacity="1";

            element.style.transform="translateY(0)";


        }


    });


};



window.addEventListener(
"scroll",
revealOnScroll
);



revealElements.forEach(element=>{


    element.style.opacity="0";

    element.style.transform="translateY(50px)";

    element.style.transition=
    "all 0.8s ease";


});



revealOnScroll();








// =========================
// COUNTER ANIMATION
// =========================


function animateCounter(element,target){


let count=0;


let speed=target/100;



let timer=setInterval(()=>{


count+=speed;


if(count>=target){

count=target;

clearInterval(timer);

}



element.innerText=
Math.floor(count)+"+";


},20);


}





// =========================
// IMAGE LAZY LOADING
// =========================


const images=document.querySelectorAll("img");


images.forEach(img=>{


img.loading="lazy";


});








// =========================
// CURRENT YEAR FOOTER
// =========================


const year = new Date().getFullYear();


const footerText =
document.querySelector("footer p");


if(footerText){


footerText.innerHTML =
`© ${year} R Force Fitness. All Rights Reserved.`;


}








// =========================
// SMOOTH SCROLL
// =========================


document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{


anchor.addEventListener("click",function(e){


e.preventDefault();



document.querySelector(
this.getAttribute("href")
)
.scrollIntoView({

behavior:"smooth"

});



});


});








// =========================
// PHONE BUTTON TRACKING
// =========================


const joinButtons =
document.querySelectorAll(".btn, .plan-card a");



joinButtons.forEach(button=>{


button.addEventListener("click",()=>{


console.log(
"Customer clicked Join Button"
);


});


});