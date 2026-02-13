// Handle background music
const bgMusic = document.getElementById('bgMusic');

// Try to play music with user interaction fallback
document.addEventListener('click', () => {
    bgMusic.play().catch(error => {
        console.log('Audio autoplay prevented. User interaction required.');
    });
});

// Music volume control (optional)
bgMusic.volume = 0.5;

function goBack() {
    window.location.href = 'index.html';
}

function shareJoy() {
    const message = "She said YES! 💕 We're officially together!";
    
    // Copy to clipboard
    navigator.clipboard.writeText(message).then(() => {
        alert("Joy shared! Message copied to clipboard: " + message);
    }).catch(() => {
        alert(message);
    });
}

// Add some interactive elements
document.addEventListener('DOMContentLoaded', () => {
    // Add click to play music if autoplay fails
    const coupleImage = document.getElementById('coupleImage');
    if (coupleImage) {
        coupleImage.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play();
            }
        });
    }
    
    // Heart animation on click anywhere on page
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') return;
        
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '2em';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '999';
        heart.style.animation = 'floatUp 2s ease-out forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 2000);
    });
    
    // Add float up animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-100px) scale(0);
            }
        }
    `;
    document.head.appendChild(style);
});
