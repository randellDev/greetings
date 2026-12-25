# Happy New Year 2027 — interactive greeting

A mobile-first greeting webpage made with HTML, CSS, JavaScript, Three.js, and a canvas fireworks effect.

## Run it in VS Code

1. Open this `new-year-2027` folder in VS Code.
2. Install the **Live Server** extension (Ritwick Dey) if you do not already have it.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Keep an internet connection while testing because Three.js and Google Fonts load from CDNs.

You can also run a local server from this folder with Python:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Add your own photos

Put your photos in `assets/photos/` and name them exactly:

- `photo-1.jpg`
- `photo-2.jpg`
- `photo-3.jpg`

JPG images are recommended. If your photos are PNG or WebP, either convert them to JPG or change the matching image filename in `index.html`.

## Customize the message

Open `index.html` and find the text inside `.intro` to change the short greeting. The longer message is inside `#hidden-message`.

## Publish it free

### Netlify Drop (quickest)
1. Go to https://app.netlify.com/drop
2. Sign in or create a free account if prompted.
3. Drag the entire `new-year-2027` project folder onto the page.
4. Netlify publishes it and gives you a public URL to share.

Keep `index.html`, `style.css`, `script.js`, and the `assets` folder together when uploading. Anyone with the link can view the page and photos, so only include photos you are comfortable sharing.

## Notes

- Fireworks and the 3D particle background start automatically when the page loads.
- Mobile browsers may reduce animations when battery-saving or reduced-motion settings are enabled.
- Audio is intentionally not included; phones generally block autoplay audio unless the visitor interacts with the page.
