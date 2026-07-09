const cards = document.querySelectorAll(".card");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.opacity = "1";
      entry.target.transform = "translateY(0)";
    }
  });
});
cards.forEach(card =>{
  card.target.opacity = "0";
  card.target.transform = "translateY(40x)";
   card.target.transition = ".6s";
   observer.observe(card)
});
