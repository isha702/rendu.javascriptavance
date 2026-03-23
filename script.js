function flipCard(card){
            card.classList.toggle("flipped");
        }
      function toggleFavorite(event){
            event.stopPropagation();
            var heart = event.target;
            heart.classList.toggle("favorited");
        }


let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

function toggleFavorite(event, cardId) {
    event.stopPropagation();
    
    const button = event.currentTarget;
    const index = favorites.indexOf(cardId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        button.classList.remove('active');
    } else {
        favorites.push(cardId);
        button.classList.add('active');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoriteCount();
    
    if (document.getElementById('favoritesPage').style.display !== 'none') {
        showFavoritesPage();
    }
    
    updateAllFavoriteButtons(cardId);
}

function updateAllFavoriteButtons(cardId) {
    const isFavorite = favorites.includes(cardId);
    const buttons = document.querySelectorAll(`[data-id="${cardId}"] .favorite-btn`);
    
    buttons.forEach(button => {
        if (isFavorite) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

function updateFavoriteCount() {
    document.getElementById('favCount').textContent = favorites.length;
}

function showFavoritesPage() {
    const container = document.getElementById('favoriteCards');
    const cards = document.querySelectorAll('#homePage .flip-card');
    let html = '';
    
    cards.forEach(card => {
        const cardId = parseInt(card.getAttribute('data-id'));
        if (favorites.includes(cardId)) {
            html += card.outerHTML;
        }
    });
    
    if (html === '') {
        container.innerHTML = '<p class="empty-message">Aucune carte favorite pour le moment.</p>';
    } else {
        container.innerHTML = html;
    }
}

function showPage(page) {
    const homePage = document.getElementById('homePage');
    const favoritesPage = document.getElementById('favoritesPage');
    
    if (page === 'home') {
        homePage.style.display = 'block';
        favoritesPage.style.display = 'none';
    } else if (page === 'favorites') {
        homePage.style.display = 'none';
        favoritesPage.style.display = 'block';
        showFavoritesPage();
    }
}


window.addEventListener('load', function() {
    updateFavoriteCount();
    
    favorites.forEach(cardId => {
        const buttons = document.querySelectorAll(`[data-id="${cardId}"] .favorite-btn`);
        buttons.forEach(button => button.classList.add('active'));
    });
});

const swiper = new Swiper('.swiper', {
  slidesPerView: 1,
  spaceBetween: 20,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    }
  }
});