(() => {
  const slidesEl = document.querySelector('.slides');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  let index = 0;
  const count = slides.length;

  function goTo(i){
    index = ((i % count) + count) % count;
    slidesEl.style.transform = `translateX(-${index * 100}%)`;
  }

  prevBtn.addEventListener('click', ()=> goTo(index-1));
  nextBtn.addEventListener('click', ()=> goTo(index+1));

  // Keyboard support
  window.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowLeft') prevBtn.click();
    if(e.key === 'ArrowRight') nextBtn.click();
  });

  // Simple swipe support for touch
  let startX = null;
  slidesEl.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
  slidesEl.addEventListener('touchend', e => {
    if (startX === null) return;
    const endX = e.changedTouches[0].clientX;
    const dx = endX - startX;
    if (Math.abs(dx) > 40) {
      if (dx > 0) prevBtn.click(); else nextBtn.click();
    }
    startX = null;
  });

  // Optional: auto-size if slides change
  window.addEventListener('resize', ()=> goTo(index));

  // Initialize
  goTo(0);

  // Background audio auto-play (starts muted due to browser autoplay policy)
  const audio = document.getElementById('blue');
  if(audio){
    audio.play().catch(()=>{});
    // Unmute on first user interaction
    const unmute = () => {
      audio.muted = false;
      document.removeEventListener('click', unmute);
      document.removeEventListener('keydown', unmute);
    };
    document.addEventListener('click', unmute);
    document.addEventListener('keydown', unmute);
  }



  // Landing page: show slider when user clicks Yes/No (no Enter button)
  const landing = document.getElementById('landing');
  const sliderMain = document.getElementById('slider');
  if(landing && sliderMain){
    // hide slider until entering
    sliderMain.classList.add('hidden');

    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');

    if(yesBtn){
      yesBtn.addEventListener('click', () => {
        landing.classList.add('hidden');
        sliderMain.classList.remove('hidden');
        // Play blue audio
        const blueAudio = document.getElementById('blue');
        const tomorrowAudio = document.getElementById('tomorrow');
        if(tomorrowAudio) tomorrowAudio.pause();
        if(blueAudio){
          blueAudio.muted = false;
          blueAudio.play().catch(()=>{});
        }
        sliderMain.focus();
      });
      yesBtn.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); yesBtn.click(); } });
    }

    if(noBtn){
      // Show confirmation overlay instead of entering immediately
      const confirmOverlay = document.getElementById('confirm');
      const confirmYes = document.getElementById('confirm-yes');
      const confirmNo = document.getElementById('confirm-no');
      const confirm2Overlay = document.getElementById('confirm-2');
      const confirm2Yes = document.getElementById('confirm-2-yes');
      const confirm2No = document.getElementById('confirm-2-no');
      const confirm3Overlay = document.getElementById('confirm-3');
      const confirm3Yes = document.getElementById('confirm-3-yes');
      const confirm3No = document.getElementById('confirm-3-no');
      const confirm4Overlay = document.getElementById('confirm-4');
      const confirm4Yes = document.getElementById('confirm-4-yes');
      const confirm4No = document.getElementById('confirm-4-no');
      const confirm5Overlay = document.getElementById('confirm-5');
      const confirm5Yes = document.getElementById('confirm-5-yes');

      noBtn.addEventListener('click', () => {
        // hide landing, show confirmation
        landing.classList.add('hidden');
        if(confirmOverlay) confirmOverlay.classList.remove('hidden');
        // Switch to tomorrow audio
        const blueAudio = document.getElementById('blue');
        const tomorrowAudio = document.getElementById('tomorrow');
        if(blueAudio && tomorrowAudio){
          blueAudio.pause();
          tomorrowAudio.currentTime = 0;
          tomorrowAudio.muted = false;
          tomorrowAudio.load();
          tomorrowAudio.play().catch(err => console.log('Tomorrow audio play error:', err));
        }
      });
      noBtn.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); noBtn.click(); } });

      if(confirmYes){
        confirmYes.addEventListener('click', () => {
          // proceed to slideshow, play blue audio
          if(confirmOverlay) confirmOverlay.classList.add('hidden');
          sliderMain.classList.remove('hidden');
          // Play blue audio
          const blueAudio = document.getElementById('blue');
          const tomorrowAudio = document.getElementById('tomorrow');
          if(tomorrowAudio) tomorrowAudio.pause();
          if(blueAudio){
            blueAudio.muted = false;
            blueAudio.play().catch(()=>{});
          }
          sliderMain.focus();
        });
        confirmYes.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); confirmYes.click(); } });
      }

      if(confirmNo){
        confirmNo.addEventListener('click', () => {
          // show second confirmation with no background 2
          if(confirmOverlay) confirmOverlay.classList.add('hidden');
          if(confirm2Overlay) confirm2Overlay.classList.remove('hidden');
          // Play tomorrow audio
          const blueAudio = document.getElementById('blue');
          const tomorrowAudio = document.getElementById('tomorrow');
          if(blueAudio && tomorrowAudio){
            blueAudio.pause();
            tomorrowAudio.currentTime = 0;
            tomorrowAudio.muted = false;
            tomorrowAudio.load();
            tomorrowAudio.play().catch(err => console.log('Tomorrow audio play error:', err));
          }
        });
        confirmNo.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); confirmNo.click(); } });
      }

      if(confirm2Yes){
        confirm2Yes.addEventListener('click', () => {
          // proceed to slideshow from second confirmation, play blue audio
          if(confirm2Overlay) confirm2Overlay.classList.add('hidden');
          sliderMain.classList.remove('hidden');
          // Play blue audio
          const blueAudio = document.getElementById('blue');
          const tomorrowAudio = document.getElementById('tomorrow');
          if(tomorrowAudio) tomorrowAudio.pause();
          if(blueAudio){
            blueAudio.muted = false;
            blueAudio.play().catch(()=>{});
          }
          sliderMain.focus();
        });
        confirm2Yes.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); confirm2Yes.click(); } });
      }

      if(confirm2No){
        confirm2No.addEventListener('click', () => {
          // show third confirmation with no background 3
          if(confirm2Overlay) confirm2Overlay.classList.add('hidden');
          if(confirm3Overlay) confirm3Overlay.classList.remove('hidden');
          // Play tomorrow audio
          const tomorrowAudio = document.getElementById('tomorrow');
          if(tomorrowAudio){
            tomorrowAudio.currentTime = 0;
            tomorrowAudio.muted = false;
            tomorrowAudio.load();
            tomorrowAudio.play().catch(err => console.log('Tomorrow audio play error:', err));
          }
        });
        confirm2No.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); confirm2No.click(); } });
      }

      if(confirm3Yes){
        confirm3Yes.addEventListener('click', () => {
          // proceed to slideshow from third confirmation, play blue audio
          if(confirm3Overlay) confirm3Overlay.classList.add('hidden');
          sliderMain.classList.remove('hidden');
          // Play blue audio
          const blueAudio = document.getElementById('blue');
          const tomorrowAudio = document.getElementById('tomorrow');
          if(tomorrowAudio) tomorrowAudio.pause();
          if(blueAudio){
            blueAudio.muted = false;
            blueAudio.play().catch(()=>{});
          }
          sliderMain.focus();
        });
        confirm3Yes.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); confirm3Yes.click(); } });
      }

      if(confirm3No){
        confirm3No.addEventListener('click', () => {
          // show fourth confirmation with cry gif
          if(confirm3Overlay) confirm3Overlay.classList.add('hidden');
          if(confirm4Overlay) confirm4Overlay.classList.remove('hidden');
          // Play tomorrow audio
          const tomorrowAudio = document.getElementById('tomorrow');
          if(tomorrowAudio){
            tomorrowAudio.currentTime = 0;
            tomorrowAudio.muted = false;
            tomorrowAudio.load();
            tomorrowAudio.play().catch(err => console.log('Tomorrow audio play error:', err));
          }
        });
        confirm3No.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); confirm3No.click(); } });
      }
      if(confirm4Yes){
        confirm4Yes.addEventListener('click', () => {
          // proceed to slideshow from fourth confirmation, play blue audio
          if(confirm4Overlay) confirm4Overlay.classList.add('hidden');
          sliderMain.classList.remove('hidden');
          // Play blue audio
          const blueAudio = document.getElementById('blue');
          const tomorrowAudio = document.getElementById('tomorrow');
          if(tomorrowAudio) tomorrowAudio.pause();
          if(blueAudio){
            blueAudio.muted = false;
            blueAudio.play().catch(()=>{});
          }
          sliderMain.focus();
        });
        confirm4Yes.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); confirm4Yes.click(); } });
      }

      if(confirm4No){
        confirm4No.addEventListener('click', () => {
          // show fifth confirmation with only yes button
          if(confirm4Overlay) confirm4Overlay.classList.add('hidden');
          if(confirm5Overlay) confirm5Overlay.classList.remove('hidden');
          // Play tomorrow audio
          const tomorrowAudio = document.getElementById('tomorrow');
          if(tomorrowAudio){
            tomorrowAudio.currentTime = 0;
            tomorrowAudio.muted = false;
            tomorrowAudio.load();
            tomorrowAudio.play().catch(err => console.log('Tomorrow audio play error:', err));
          }
        });
        confirm4No.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); confirm4No.click(); } });
      }

      if(confirm5Yes){
        confirm5Yes.addEventListener('click', () => {
          // proceed to slideshow from fifth confirmation, play blue audio
          if(confirm5Overlay) confirm5Overlay.classList.add('hidden');
          sliderMain.classList.remove('hidden');
          // Play blue audio
          const blueAudio = document.getElementById('blue');
          const tomorrowAudio = document.getElementById('tomorrow');
          if(tomorrowAudio) tomorrowAudio.pause();
          if(blueAudio){
            blueAudio.muted = false;
            blueAudio.play().catch(()=>{});
          }
          sliderMain.focus();
        });
        confirm5Yes.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); confirm5Yes.click(); } });
      }
    }
  }

  // Thank you button functionality for slide 3
  const thankYouBtns = document.querySelectorAll('.thank-you-btn');
  thankYouBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const thankYouText = btn.nextElementSibling;
      if(thankYouText && thankYouText.classList.contains('thank-you-text')){
        thankYouText.classList.toggle('visible');
        thankYouText.classList.toggle('hidden');
        btn.textContent = thankYouText.classList.contains('visible') ? 'Hide Message' : 'Thank You';
      }
    });
  });

})();
