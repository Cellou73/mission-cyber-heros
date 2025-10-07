// script.js — gestion de la progression et chronomètre
(function(){
  const totalStages = 10;

  // Start button on index.html
  const startBtn = document.getElementById('startBtn');
  if(startBtn){
    startBtn.addEventListener('click', function(){
      // Set mission start and unlock stage 1
      if(!localStorage.getItem('mission_start_time')){
        localStorage.setItem('mission_start_time', Date.now());
      }
      localStorage.setItem('unlocked_stage_1', '1');
      window.location = 'stage1.html';
    });
  }

  // Protect finish.html from direct access: require stage10 unlocked
  if(window.location.pathname.endsWith('finish.html')){
    if(!localStorage.getItem('unlocked_stage_10')){
      alert('Accès non autorisé — tu dois compléter toutes les étapes avant d\'arriver ici.');
      window.location = 'index.html';
    }
  }

  // For every page, update visible progress bar when present
  document.querySelectorAll('.progress-fill').forEach(function(el){
    // Try to parse current step from .progress-text if available
    const txt = document.querySelector('.progress-text');
    if(txt){
      const m = txt.textContent.match(/Étape\s*(\d+)/i);
      if(m){
        const current = Number(m[1]);
        const pct = Math.round((current / totalStages) * 100);
        el.style.width = pct + '%';
      }
    }
  });

  // Prevent direct navigation to a stage without previous unlocked (for pages stage2..stage10)
  (function fallbackStageGuard(){
    const p = window.location.pathname;
    const match = p.match(/stage(\d+)\.html$/i);
    if(match){
      const stage = Number(match[1]);
      if(stage > 1){
        const prevKey = 'unlocked_stage_' + (stage-1);
        if(!localStorage.getItem(prevKey)){
          alert('Accès non autorisé — commence par l\'étape précédente.');
          window.location = 'index.html';
        }
      }
    }
  })();

})();