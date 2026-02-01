const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const question = document.getElementById('question');
const gif = document.getElementById('gif');

// Funkcja uciekania przycisku "Nie"
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// Reakcja na kliknięcie "Tak"
yesBtn.addEventListener('click', () => {
    question.innerHTML = "Jej! Kocham Cię! 🎉❤️";
    gif.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHp4ZzR4ZzR4ZzR4ZzR4ZzR4ZzR4ZzR4ZzR4ZzR4ZzR4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/MDJ9IbxxvDUQM/giphy.gif";
    noBtn.style.display = 'none'; // Ukryj przycisk "Nie"
});