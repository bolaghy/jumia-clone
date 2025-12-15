
const container = document.querySelector('.promo-container');




document.querySelector('.left').onclick = () => {
  container.scrollBy({left: -200, behavior: 'smooth'});
};

document.querySelector('.right').onclick = () => {
  container.scrollBy({left: 200, behavior: 'smooth'});
};


