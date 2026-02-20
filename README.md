# Smooth Slider

Simple, lightweight slider with smooth transitions and arrow controls placed at the bottom of the component.

To try it locally, open the `index.html` file in your browser (double-click it), or run this from PowerShell in the project folder:

```powershell
Start-Process index.html
```

Background music and autoplay behavior:
- Place an MP3 file named `audio.mp3` in the same folder as `index.html`, or edit the `src` attribute of the `<audio>` element in `index.html` to point to your file or a URL.
- The page attempts to autoplay the audio muted (browsers allow muted autoplay). When you click a slide image (or press Enter/Space while it's focused) the slide will reveal a compliment and the audio will be unmuted so you hear it.
- You can also use the top-right music button to toggle audible playback.

Note: Most browsers block audible autoplay to protect users. This project uses a muted autoplay then unmutes on user interaction (image click or audio button), which works reliably across modern browsers.

Notes about the removed input:
- The interactive textarea was removed per your request. If you want visual text on your slides, add it directly into the image file before placing it in the project (so the text is part of the visual), or replace the `src` of each `.slide-image` with your prepared image.

Files:
- index.html — markup for the slider and landing screen
- styles.css — styles and transitions
- script.js — interaction (prev/next, keyboard, touch) and landing logic

Landing page:
- A simple welcome screen now appears before the slides. Click the `Enter` button to open the slideshow.

Adding GIF backgrounds:
- Place the GIF files named `background 1.gif` and `background 2.gif` into the same folder as `index.html`.
- `background 1.gif` is used as the landing screen background; `background 2.gif` is used as the page/slider background (so GIFs are behind the slides, not inside them).
- If your GIF filenames differ, update the `body` background or the `.landing` background in `styles.css`.

Additional background filenames:
- The confirmation overlay shown when selecting No uses `no background 1.jpg`. If your file has the alternative extension `no background 1.jng`, the CSS now tries that filename first as a fallback.
- Place either `no background 1.jpg` or `no background 1.jng` alongside `index.html`.

Yes/No buttons:
- Place `yes button.png` and `no botton.png` in the project folder (same folder as `index.html`).
- The landing screen now shows two image buttons. Clicking `Yes` enters the slideshow and unmutes the audio; clicking `No` enters the slideshow but keeps audio muted.
