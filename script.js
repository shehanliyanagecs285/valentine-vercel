const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const memePopup = document.getElementById('memePopup');
const memeText = document.getElementById('memeText');
const memeImage = document.getElementById('memeImage');
const mainTitle = document.querySelector('.main-title');
const heartAnimation = document.querySelector('.heart-animation');

const memes = [
    {
        text: "Seriously? 😭",
        image: "assets/meme1.jfif"
    },
    {
        text: "Why would you click NO?",
        image: "assets/meme2.jfif"
    },
    {
        text: "Come on... Really?",
        image: "assets/meme3.jfif"
    },
    {
        text: "Don't break my heart 💔",
        image: "assets/meme4.jfif"
    },
    {
        text: "Please reconsider 🥺",
        image: "assets/meme5.jfif"
    },
    {
        text: "Not the right choice...",
        image: "assets/meme6.jfif"
    },
    {
        text: "Are you sure about that?",
        image: "assets/meme7.jfif"
    },
    {
        text: "Pick YES instead! 💕",
        image: "assets/meme8.jfif"
    },
    {
        text: "Think again! 💔",
        image: "assets/meme9.jfif"
    },
    {
        text: "I'm begging you... Say YES!",
        image: "assets/meme10.jfif"
    }
];

let clickCount = 0;

// Make NO button run away only on click
noBtn.addEventListener('click', handleNoClick);
yesBtn.addEventListener('click', handleYesClick);

function moveButton() {
    const buttonWidth = noBtn.offsetWidth || 120;
    const buttonHeight = noBtn.offsetHeight || 50;
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    
    // Ensure button is visible
    noBtn.style.position = 'fixed';
    noBtn.style.display = 'block';
    noBtn.style.visibility = 'visible';
    noBtn.style.zIndex = '1999';
    
    // Generate random position keeping button fully on screen
    let randomX = Math.random() * (screenWidth - buttonWidth - 40) + 20;
    let randomY = Math.random() * (screenHeight - buttonHeight - 200) + 100;
    
    // Clamp values to ensure they're valid
    randomX = Math.max(20, Math.min(randomX, screenWidth - buttonWidth - 20));
    randomY = Math.max(100, Math.min(randomY, screenHeight - buttonHeight - 150));
    
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

function handleNoClick(e) {
    e.preventDefault();
    clickCount++;
    
    // Hide title and heart animation on first click
    if (clickCount === 1) {
        mainTitle.style.display = 'none';
        heartAnimation.style.display = 'none';
    }
    
    // Make YES button bigger and bigger
    const currentSize = parseInt(yesBtn.style.fontSize) || 20;
    yesBtn.style.fontSize = (currentSize + 5) + 'px';
    yesBtn.style.padding = (15 + clickCount * 5) + 'px ' + (40 + clickCount * 10) + 'px';
    
    // Show meme popup
    showMeme();
}

function handleYesClick() {
    // Redirect to the success page
    window.location.href = 'yes.html';
}

function showMeme() {
    const randomMeme = memes[Math.floor(Math.random() * memes.length)];
    memeText.textContent = randomMeme.text;
    memeImage.src = randomMeme.image;
    memeImage.style.display = 'block';
    memePopup.classList.remove('hidden');
}

function closeMeme() {
    memePopup.classList.add('hidden');
}

// Close meme when clicking outside
memePopup.addEventListener('click', function(e) {
    if (e.target === memePopup) {
        closeMeme();
    }
});
