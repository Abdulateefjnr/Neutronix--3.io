// SCROLL TO //
let scrollto = document.getElementById('scrollto');

window.onscroll = function() {scrollfunction()};

function scrollfunction() {
  if (document.body.scrollTop > 30 || document.documentElement.scrollTop > 30){
    scrollto.style.display = "block";
  }
  else{
    scrollto.style.display = "none";
  }
}

function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop > 20
  document.documentElement.scrollTop = 0;
}

// NAVSEARCH//
function navserach() {
  var naviconsspace = document.getElementById("navseracH");
  naviconsspace.classList.toggle("PLAYSHOW");
}

// NAVBAR //
var navbar =document.getElementById("navbar");

function showMenu() {
  navbar.style.left = "0";
  document.getElementById("main").style.filter = "blur(5px)";
}

function hideMenu() {
  navbar.style.left = " -280px";
  document.getElementById("main").style.filter = "blur(0px)";
}

function wclose() {
  navbar.style.left = " -280px";
  document.getElementById("main").style.filter = "blur(0px)";
}


// NAVSTICKY //
const nav = document.querySelector('nav'); window.addEventListener("scroll",function(){
 
  if(document.documentElement.scrollTop > 20){ nav.classList.add("sticky");
  } else{
    nav.classList.remove("sticky");
  }
})

// SliderImg //
var HeaderImg = document.getElementById("HeaderImg");
var Images = new Array(
  "assest/slider/slider1.png",
  "assest/slider/slider2.png",
  "assest/slider/slider3.png",
);

var len = Images.length;
var i = 0;

function header() {
  if(i > len-1){
    i = 0
  }

  HeaderImg.src = Images[i];
  i++;
  setTimeout('header()', 3000);
}
