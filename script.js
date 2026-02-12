// const scroll = new LocomotiveScroll({
//     el: document.querySelector('#main'),
//     smooth: true
// });

// function firstPageAnim(){
//     var t1=gsap.timeline();

//     t1.from("#nav",{
//         y:'-10',
//         opacity:0,
//         duration:1,
//         ease: "expo.inOut"
//     })
//     .to(".boundingelem",{
//         y:0,
//         ease: "expo.inOut",
//         duration:2,
//         delay:-1,
//         stagger:.2
       
//     })
//     .from("#herofooter",{
//         y:'-10',
//         opacity:0,
//         duration:1.5,
//         delay:-1,
//         ease: "expo.inOut"
//     })
// }

// //jab mouse move ho hum log skeww kr paye aur maximum skew and mininmum skew define kr paye  jab mouse move ho chaapta ki value badee or jab mouse chalna bnd ho jaye to chapta chata lo

// var timeout

// function circleChapta(){
   
//         //define scale value
//     var xscale=1;
//     var yscale=1;

//     var xprev=0;
//     var yprev=0;
//     window.addEventListener("mousemove",function(dets){
//         clearTimeout(timeout);
//         xscale=gsap.utils.clamp(.8,1.2,dets.clientX-xprev);
//         yscale=gsap.utils.clamp(.8,1.2,dets.clientY-yprev);
//         xprev=dets.clientX;
//         yprev=dets.clientY;


       
//        circleMouseFollower(xscale,yscale);
//        timeout=setTimeout(function(){
//          document.querySelector("#minicircle").style.transform =
//             `translate(${dets.clientX}px, ${dets.clientY}px) scale(1,1)`;
//        },100)


//     });
//  }


// function circleMouseFollower(xscale,yscale) {
//     window.addEventListener("mousemove", function (dets) {
//         document.querySelector("#minicircle").style.transform =
//             `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale},${yscale})`;
//     });
// }
// circleChapta();
// circleMouseFollower();
// firstPageAnim();

// //teeno element ko select kro uske baad teen per mouse move lagao jab mouse move ho ye pta kro mouse kha se kha per hai mouse ki x and y position pta kro ab mouse ki x y position badle us image ko show kro and us image ko move kro move krte vakt rotate kro jaise jaise mouse tej chle vaise vaise rotation tej ho jaye
// document.querySelectorAll(".elem").forEach(function(elem){
//     var rotate=0;
//     var diffrot=0;
//     elem.addEventListener("mouseleave",function(dets){
//         gsap.to(elem.querySelector("img"),{
//             opacity:0,
//             ease:Power3,
//             duration:.5,
//        });
//     });

//     elem.addEventListener("mousemove",function(dets){
//        var diff=dets.clientY-elem.getBoundingClientRect().top; 
//         diffrot=dets.clientX-rotate;
//         rotate=dets.clientX;
        
//        gsap.to(elem.querySelector("img"),{
//         opacity:1,
//         ease:"power3.out",
//         top:diff,
//         left:dets.clientX,
//         rotate:gsap.utils.clamp(-20,20,diffrot*.5),
//        });
//     });
// });
var timeout;

const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

function firstPageAnim() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: "-10",
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut,
  })
    .to(".boundingelem", {
      y: 0,
      ease: Expo.easeInOut,
      duration: 2,
      delay: -1,
      stagger: 0.2,
    })
    .from("#herofooter", {
      y: -10,
      opacity: 0,
      duration: 1.5,
      delay: -1,
      ease: Expo.easeInOut,
    });
}

function circleChaptaKaro() {
  // define default scale value
  var xscale = 1;
  var yscale = 1;

  var xprev = 0;
  var yprev = 0;

  window.addEventListener("mousemove", function (dets) {
    clearTimeout(timeout);

    xscale = gsap.utils.clamp(0.8, 1.2, dets.clientX - xprev);
    yscale = gsap.utils.clamp(0.8, 1.2, dets.clientY - yprev);

    xprev = dets.clientX;
    yprev = dets.clientY;

    circleMouseFollower(xscale, yscale);

    timeout = setTimeout(function () {
      document.querySelector(
        "#minicircle"
      ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1, 1)`;
    }, 100);
  });
}

function circleMouseFollower(xscale, yscale) {
  window.addEventListener("mousemove", function (dets) {
    document.querySelector(
      "#minicircle"
    ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
  });
}

circleChaptaKaro();
circleMouseFollower();
firstPageAnim();

// teeno element ko sleect karo, uske baad teeno par ek mousemove lagao, jab mousemove ho to ye pata karo ki mouse kaha par hai, jiska matlab hai mouse ki x and y position pata karo, ab mouse ki x y position ke badle us image ko show karo and us image ko move karo, move karte waqt rotate karo, and jaise jaise mouse tez chale waise waise rotation bhi tez ho jaye

document.querySelectorAll(".elem").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;

  elem.addEventListener("mouseleave", function (dets) {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: Power3,
      duration: 0.5,
    });
  });

  elem.addEventListener("mousemove", function (dets) {
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrot = dets.clientX - rotate;
    rotate = dets.clientX;
    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: dets.clientX,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
    });
  });
});