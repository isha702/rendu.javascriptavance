  function flipCard(card){
            card.classList.toggle("flipped");
        }

      function toggleFavorite(event){
            event.stopPropagation();
            var heart = event.target;
            heart.classList.toggle("favorited");
        }
