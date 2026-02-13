# Valentine's Day Proposal Website 💕

A beautiful, romantic website to ask your girlfriend to be your Valentine!

## Features

✨ Interactive proposal page with:
- "YES" and "NO" buttons
- NO button runs away from cursor and changes position on click
- Meme popups appear with funny messages each time NO is clicked
- YES button grows larger with each NO click
- Smooth animations and transitions

🎉 Success page with:
- Love letter
- Heart-shaped confetti animation
- Background romantic music
- Image of the couple
- Interactive elements

## Setup Instructions

### 1. Add Your Photo
Replace the placeholder image by adding your couple photo:
- File: `assets/couple.jpg`
- Recommended size: 300x300px or larger
- Format: JPG, PNG, or any image format

You can rename your existing image to `couple.jpg` and place it in the `assets` folder.

### 2. Add Background Music
Add a romantic song for the success page:
- File: `assets/love-song.mp3`
- Format: MP3 (or you can change the source format in `yes.html` if using a different format)
- Recommended duration: 3-5 minutes

You can use royalty-free music from:
- YouTube Audio Library (youtube.com/audiolibrary)
- Incompetech (incompetech.com)
- Free Music Archive (freemusicarchive.org)

### 3. Hosting Options

Deploy this website using any of these free options:

#### Option A: GitHub Pages
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in settings
4. Access your site at `yourusername.github.io/valentine`

#### Option B: Netlify
1. Visit netlify.com
2. Drag and drop your folder
3. Get an instant URL

#### Option C: Vercel
1. Visit vercel.com
2. Connect your GitHub or upload files
3. Auto-deployment

#### Option D: Firebase Hosting
1. Install Firebase CLI
2. Run `firebase init`
3. Deploy with `firebase deploy`

#### Option E: Local Server (for testing)
Run a simple Python server:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`

## File Structure

```
valentine/
├── index.html              # Main proposal page
├── yes.html               # Success page with love letter
├── style.css              # Main page styling
├── yes-style.css          # Success page styling
├── script.js              # Main page interactions
├── yes-script.js          # Success page interactions
├── confetti.js            # Confetti animation
├── assets/
│   ├── couple.jpg         # Your couple photo (ADD THIS)
│   └── love-song.mp3      # Background music (ADD THIS)
└── README.md              # This file
```

## Customization

### Change the Love Letter
Edit the text in `yes.html` under the `<div class="love-letter">` section.

### Change Colors
Edit the color gradients in `style.css` and `yes-style.css`:
- Main gradient: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Success gradient: `linear-gradient(135deg, #f093fb 0%, #f5576c 100%)`

### Change Meme Messages
Edit the `memeMessages` array in `script.js` to add your own funny messages.

### Customize Button Text
Edit the button text in `index.html` and `yes.html`.

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Tips for Best Results

1. **Test on mobile**: Make sure it works on her device
2. **Add personal touches**: Edit the love letter with your own words
3. **Choose the right song**: Pick a song that's meaningful to both of you
4. **Test the audio**: Make sure the music plays correctly before showing her
5. **Choose the perfect moment**: Maybe show it when she's free and can enjoy it properly

## Troubleshooting

### Audio not playing
- Some browsers require user interaction before playing audio
- Make sure the file is in the correct location: `assets/love-song.mp3`
- Check browser console for errors

### Image not showing
- Move your image file to `assets/` folder
- Rename it to `couple.jpg` or update the filename in `yes.html`
- Make sure it's a valid image format

### NO button behavior issues
- Works best on desktop with mouse
- On mobile, tap behavior is similar
- Try hovering over or clicking the button multiple times

## Good Luck! 💕

This website will definitely make her smile, laugh, and say YES!

---

**Made with ❤️ for your special someone**
