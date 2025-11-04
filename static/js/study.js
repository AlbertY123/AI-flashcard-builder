document.addEventListener('DOMContentLoaded', function() {
    const flashcards = document.querySelectorAll('.flashcard-item');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const cardCount = document.getElementById('card-count');
    
    let currentIndex = 0;
    const totalCards = flashcards.length;
    
    // Update card counter
    function updateCounter() {
        cardCount.textContent = `${currentIndex + 1} / ${totalCards}`;
    }
    
    // Show current card
    function showCard(index) {
        flashcards.forEach((card, i) => {
            card.classList.remove('active', 'flipped');
            if (i === index) {
                card.classList.add('active');
            }
        });
        updateCounter();
        updateButtons();
    }
    
    // Update navigation buttons
    function updateButtons() {
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === totalCards - 1;
    }
    
    // Flip card on click
    flashcards.forEach(card => {
        card.addEventListener('click', function() {
            if (this.classList.contains('active')) {
                this.classList.toggle('flipped');
            }
        });
    });
    
    // Navigation
    prevBtn.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex--;
            showCard(currentIndex);
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentIndex < totalCards - 1) {
            currentIndex++;
            showCard(currentIndex);
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            currentIndex--;
            showCard(currentIndex);
        } else if (e.key === 'ArrowRight' && currentIndex < totalCards - 1) {
            currentIndex++;
            showCard(currentIndex);
        } else if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            const activeCard = document.querySelector('.flashcard-item.active');
            if (activeCard) {
                activeCard.classList.toggle('flipped');
            }
        }
    });
    
    // Initialize
    showCard(0);
    updateButtons();
});

