document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                var target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    var navHeight = 80;
                    var targetPosition = target.offsetTop - navHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        
        var tierButtons = document.querySelectorAll('.tier-btn');
        for (var i = 0; i < tierButtons.length; i++) {
            tierButtons[i].addEventListener('click', function() {
                var tierName = this.parentElement.querySelector('.tier-name').textContent;
                alert('Merci de soutenir BUZZ! Vous avez choisi le palier: ' + tierName);
            });
        }

        
        window.addEventListener('scroll', function() {
            var scrolled = window.pageYOffset;
            var hero = document.querySelector('.hero-content');
            if (hero && scrolled < 600) {
                hero.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
                hero.style.opacity = 1 - (scrolled / 700);
            }
        });

        
        var cards = document.querySelectorAll('.concept-card, .tier-card');
        for (var i = 0; i < cards.length; i++) {
            cards[i].addEventListener('mouseenter', function() {
                this.style.zIndex = '10';
            });
            cards[i].addEventListener('mouseleave', function() {
                this.style.zIndex = '1';
            });
        }