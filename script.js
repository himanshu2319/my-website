// =============================
// TYPING ANIMATION
// =============================

const typing = document.getElementById("typing");

const words = [
  "BCA Student",
  "Aspiring Software Developer",
  "Python Learner",
  "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;


function typeEffect() {

  const word = words[wordIndex];

  if (deleting) {
    typing.textContent =
      word.substring(0, charIndex--);
  } 
  else {
    typing.textContent =
      word.substring(0, charIndex++);
  }


  let speed = deleting ? 50 : 90;


  if (!deleting && charIndex > word.length) {

    deleting = true;

    speed = 1200;
  }


  if (deleting && charIndex < 0) {

    deleting = false;

    wordIndex =
      (wordIndex + 1) % words.length;

    charIndex = 0;

    speed = 300;
  }


  setTimeout(typeEffect, speed);
}


typeEffect();


// =============================
// DARK / LIGHT MODE
// =============================

const themeBtn =
  document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("light");

});


// =============================
// CURRENT YEAR
// =============================

document.getElementById("year")
  .textContent = new Date().getFullYear();


// =============================
// SCROLL REVEAL
// =============================

const elements =
  document.querySelectorAll(
    ".skill, .project, .timeline-item, .contact"
  );


const observer =
  new IntersectionObserver(
    (entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.style.opacity = "1";

          entry.target.style.transform =
            "translateY(0)";

        }

      });

    },
    {
      threshold: 0.15
    }
  );


elements.forEach(element => {

  element.style.opacity = "0";

  element.style.transform =
    "translateY(25px)";

  element.style.transition =
    "all .7s ease";

  observer.observe(element);

});