// SMOOTH SCROLL
const links = document.querySelectorAll("nav ul li a");

links.forEach(link => {
  link.addEventListener("click", function(e){
    e.preventDefault();

    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({
        behavior: "smooth"
      });
  });
});

// ACTIVE NAVIGATION
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;

    if(scrollY >= sectionTop - 150){
      current = section.getAttribute("id");
    }
  });

  links.forEach(link => {
    link.classList.remove("active");

    if(link.getAttribute("href").includes(current)){
      link.classList.add("active");
    }
  });
});

// TYPING EFFECT
const text = "Computer Engineering Technology Student";
let i = 0;

function typing(){
  const typingText = document.querySelector(".typing-text");

  if(i < text.length){
    typingText.innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 70);
  }
}

window.onload = typing;

// SCROLL REVEAL
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
});

const hiddenElements = document.querySelectorAll(
  ".about-card, .skill-card, .project-card, .certificate-card, .contact-card"
);

hiddenElements.forEach(el => {
  observer.observe(el);
});