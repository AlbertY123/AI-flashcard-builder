document.addEventListener('DOMContentLoaded', function() {
    const flashcards = document.querySelectorAll('.flashcard-item');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const cardCount = document.getElementById('card-count');
    let currentIndex = 0;
    const totalCards = flashcards.length;
    // Update counter to match current flashcard index
    function updateCounter() {
        cardCount.textContent = `${currentIndex + 1} / ${totalCards}`;
    }
    // SHow currently active card (i === index)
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
    // Disable the prevBtn and nextBtn if no previous or next
    function updateButtons() {
        prevBtn.disabled = currentIndex == 0;
        nextBtn.disabled = currentIndex == totalCards - 1;
    }
    flashcards.forEach(card => {
        card.addEventListener('click', function() {
            if (this.classList.contains('active')) {
                this.classList.toggle('flipped');
            }
        });
    });
    prevBtn.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex = currentIndex -1;
            showCard(currentIndex);
        }
    });
    nextBtn.addEventListener('click', function() {
        if (currentIndex < totalCards - 1) {
            currentIndex = currentIndex +1;
            showCard(currentIndex);
        }
    });
    // Show card of index 0 or in other words the first card
    showCard(0);
    updateButtons();
});



