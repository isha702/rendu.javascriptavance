//exercice 6
function afficherNotif() {
  const notif = document.getElementById("notif");
  notif.classList.add("visible");
  setTimeout(() => {
    notif.classList.remove("visible");
  }, 3000);
}


document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.card');


    if(cards.length >= 3){
        cards[0].classList.add('pulse');  // carte 1 rebond
        cards[1].classList.add('swing');    // carte 2 rotation
        cards[2].classList.add('float');    // carte 3 fade
    }


    const btn = document.querySelector('.btn');
    if(btn){
        btn.addEventListener('click', () => {
            cards.forEach(card => {
                card.classList.toggle('spin'); 
            });
        });
    }
});

