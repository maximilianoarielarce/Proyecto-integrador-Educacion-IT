
const cards = document.querySelectorAll('.section-cards-body');


cards.forEach(card => {
  
  card.addEventListener('mouseenter', () => {
  
    card.classList.add('giro-activo');
  });


  card.addEventListener('mouseleave', () => {

    card.classList.remove('giro-activo');
  });
});



const cards2 = document.querySelectorAll('.section-cards-header');


cards2.forEach(card => {
 
  card.addEventListener('mouseenter', () => {
    
    card.classList.add('giro-activo');
  });

  
  card.addEventListener('mouseleave', () => {
   
    card.classList.remove('giro-activo');
  });
});